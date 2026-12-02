-- Run with Aseprite -b -script-param output=<directory> -script desenhar-cavaleiro.lua.
local out = assert(app.params.output)
local W, H = 192, 152
local PX, PY = 96, 118
local pi = math.pi
local sprite = Sprite(W, H, ColorMode.RGB)
local layerNames = {
  "Espada distante", "Tecido distante", "Armadura distante", "Corpo e juntas",
  "Tecido frontal", "Armadura principal", "Mao distante", "Espada proxima",
  "Armadura em primeiro plano", "Maos e dedos", "Rastro do corte"
}
local layers = {}
for i, name in ipairs(layerNames) do
  local layer = i == 1 and sprite.layers[1] or sprite:newLayer()
  layer.name = name
  layers[i] = layer
end

local function rgb(hex)
  return app.pixelColor.rgba((hex >> 16) & 255, (hex >> 8) & 255, hex & 255, 255)
end
local ink, joint, dark, shade, steel, light, glint =
  rgb(0x131725), rgb(0x1D2433), rgb(0x2B364A), rgb(0x42516C),
  rgb(0x667994), rgb(0x9BADCA), rgb(0xD6DFF0)
local wine, red, scarlet, vermilion = rgb(0x421A23), rgb(0x782B30), rgb(0xB44340), rgb(0xDA6150)
local bronze, gold, paleGold = rgb(0x714526), rgb(0xBC8845), rgb(0xE6BF73)

local function pt(x,y) return {x=x,y=y} end
local function add(a,x,y) return pt(a.x+x,a.y+y) end
local function lerp(a,b,t) return pt(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t) end
local function path(origin, coords, sx)
  local points = {}
  for i = 1, #coords, 2 do points[#points+1] = add(origin, coords[i]*(sx or 1), coords[i+1]) end
  return points
end

local images
local function fill(layer, color, points)
  local img = images[layer]
  local lo, hi = H, -1
  for _, p in ipairs(points) do lo = math.min(lo,p.y); hi = math.max(hi,p.y) end
  assert(lo >= 1 and hi < H-1, "pose touches vertical bounds")
  for y = math.ceil(lo-.5), math.floor(hi-.5) do
    local cuts = {}
    for i,a in ipairs(points) do
      local b = points[i % #points + 1]
      local row = y+.5
      if (a.y <= row and row < b.y) or (b.y <= row and row < a.y) then
        cuts[#cuts+1] = a.x+(b.x-a.x)*(row-a.y)/(b.y-a.y)
      end
    end
    table.sort(cuts)
    for i=1,#cuts,2 do
      local from, to = math.ceil(cuts[i]-.5), math.floor(cuts[i+1]-.5)
      assert(from >= 1 and to < W-1, "pose touches horizontal bounds")
      for x=from,to do img:drawPixel(x,y,color) end
    end
  end
end
local function shape(layer,color,origin,coords,sx) fill(layer,color,path(origin,coords,sx)) end
local function axis(a,b)
  local dx,dy=b.x-a.x,b.y-a.y
  local len=math.max(.01,math.sqrt(dx*dx+dy*dy))
  return dx/len,dy/len,len
end
local function strip(layer,color,a,b,coords)
  local x,y,len=axis(a,b)
  local points={}
  for i=1,#coords,2 do
    local t,s=coords[i]*len,coords[i+1]
    points[#points+1]=add(a,x*t-y*s,y*t+x*s)
  end
  fill(layer,color,points)
end

local function limb(layer,a,b,width,bright,cuff)
  local x,y=axis(a,b)
  local s=x < -.3 and -1 or 1
  strip(layer,ink,a,b,{-.07,0, .04,-width*.86, .35,-width, .84,-width*.68, 1.10,-width*.46, 1.12,width*.48, .86,width*.72, .3,width, .07,width*.85})
  strip(layer,bright and shade or dark,a,b,{.02,-width*.70,.34,-width*.80,.86,-width*.52,1.01,0,.86,width*.54,.28,width*.81})
  strip(layer,bright and steel or shade,a,b,{.03,width*s*.55,.31,width*s*.80,.86,width*s*.40,.94,width*s*.12,.50,-width*s*.12,.16,width*s*.22})
  strip(layer,bright and light or steel,a,b,{.07,width*s*.52,.31,width*s*.64,.73,width*s*.38,.40,width*s*.39})
  if cuff then strip(layer,bright and steel or shade,a,b,{.73,-width*.50,.81,0,.72,width*.55,.93,width*.52,1.02,0,.93,-width*.52}) end
end

local function boots(layer, knee, ankle, foot, facing, bright, mode)
  limb(layer,knee,ankle,5.4,bright,true)
  shape(layer,ink,knee,{-6,-5,-3,-8,4,-7,7,-1,3,5,-1,7,-6,1})
  shape(layer,bright and steel or shade,knee,{-5,-4,-1,-7,4,-5,5,0,0,5,-4,1})
  shape(layer,bright and light or steel,knee,{-5,-4,-1,-6,0,1,-1,4,-4,0})
  local f=math.cos(facing)
  local left, right = math.min(-4, -4+f*5), math.max(4, 4+f*5)
  local toeY=mode=="toe" and 5 or (mode=="lift" and 2 or 4)
  shape(layer,ink,foot,{left,-2,-4,-6,3,-7, right,-1,right+1,toeY,left-1,toeY})
  shape(layer,bright and shade or dark,foot,{left,0,-3,-5,2,-5,right,-1,right,toeY-1,left,toeY-1})
  shape(layer,bright and light or steel,foot,{left+1,1,-3,-4,-1,-4,2,0,right-2,toeY-1,left+1,toeY-1})
  if math.sin(facing) < -.55 then
    shape(layer,bright and steel or shade,foot,{-3,-4,2,-4,4,2,-4,2})
    shape(layer,dark,foot,{-4,2,4,2,3,4,-3,4})
  end
end

local function sword(layer,grip,vx,vy,length,edge)
  local point=add(grip,vx*length,vy*length)
  local function localShape(color,coords)
    local poly={}
    for i=1,#coords,2 do poly[#poly+1]=add(grip,vx*coords[i]-vy*coords[i+1],vy*coords[i]+vx*coords[i+1]) end
    fill(layer,color,poly)
  end
  local width=6.2*edge
  local guard=12
  local blade=guard+6
  localShape(ink,{-13,-3,guard+4,-3,guard+4,3,-13,3,-16,1,-16,-1})
  localShape(red,{-12,-2,guard+4,-2,guard+4,2,-12,2})
  for x=-9,8,4 do localShape(scarlet,{x,-1.8,x+2,-1.8,x+4,1.5,x+2,1.5}) end
  localShape(ink,{blade-5,-3,blade+3,-width, length*.62,-width*.74,length,0,length*.74,width*.6,blade+2,width,blade-5,3})
  localShape(shade,{blade-4,-2,blade+3,-width+1,length*.62,-width*.74+1,length-1,0,length*.72,width*.59-1,blade+2,width-1,blade-4,2})
  localShape(light,{blade+3,-width+1,length*.62,-width*.74+1,length-1,0,length*.58,-width*.30,blade+3,-width*.32})
  localShape(glint,{length*.43,-width*.79,length*.66,-width*.57,length-1,0,length*.63,-width*.37})
  localShape(dark,{blade+3,-.5,length*.63,0,length*.82,.3,length*.62,width*.28,blade+1,width*.34})
  -- The silver hooks sit above the brass guard and turn back toward the grip.
  for _,s in ipairs({-1,1}) do
    localShape(ink,{blade-4,0,blade+5,0,blade+5,s*7,blade+3,s*10,blade-2,s*11,blade+1,s*8,blade,s*5,blade-4,s*3})
    localShape(light,{blade-3,s*2,blade+4,s*2,blade+4,s*7,blade+2,s*9,blade,s*10,blade+2,s*7,blade+1,s*4})
    localShape(ink,{guard-3,0,guard+2,0,guard+4,s*8,guard+2,s*14,guard-2,s*17,guard-1,s*12,guard-5,s*7})
    localShape(bronze,{guard-2,0,guard+1,0,guard+3,s*8,guard+1,s*13,guard-1,s*15,guard,s*11,guard-4,s*6})
    localShape(gold,{guard-1,s*2,guard+1,s*2,guard+2,s*8,guard+1,s*12,guard-1,s*10,guard-3,s*6})
    localShape(paleGold,{guard+1,s*4,guard+2,s*7,guard+1,s*12,guard,s*13,guard,s*8})
  end
  localShape(paleGold,{guard-2,-2,guard+1,-1,guard+1,2,guard-2,2})
  return point
end

local function gauntlet(layer,p,angle,bright)
  local b=add(p,math.cos(angle)*5,math.sin(angle)*5)
  strip(layer,ink,p,b,{-.90,0,-.68,-4,.30,-4.5,.86,-2,.95,2,.43,4.6,-.60,4.2})
  strip(layer,bright and steel or shade,p,b,{-.62,-2.4,.26,-3.5,.68,-1.8,.73,1.8,.25,3.5,-.52,3.3})
  for _,t in ipairs({-.43,-.02,.37}) do
    strip(layer,bright and light or steel,p,b,{t,-3,t+.19,-3,t+.09,1.5,t-.09,2.7,t-.17,1.0})
  end
end

local function helmet(origin,facing,tilt)
  local v,h=math.cos(facing),math.sin(facing)
  local shift=tilt or 0
  local face=add(origin,v*3,0)
  local tip=add(face,(2-v*6)+shift,-29)
  local layer=6
  local lx,rx=-11,11
  local back=h<-.43
  local profile=math.abs(v)>.73
  local nose=v*10
  fill(layer,ink,{tip,add(tip,-8,5),add(face,-9,-11),add(face,lx,-4),add(face,-9,6),
    add(face,nose*.68,15),add(face,10,7),add(face,rx,-3),add(face,8,-8),add(tip,-2,10)})
  fill(layer,shade,{add(tip,-1,1),add(tip,-8,7),add(face,-9,-3),add(face,-7,6),add(face,nose*.68,13),
    add(face,9,5),add(face,10,-3),add(face,6,-7),add(tip,-3,10)})
  fill(layer,steel,{add(tip,-1,1),add(tip,-9,9),add(face,-9,-3),add(face,-4,1),add(face,nose*.22,-4),add(tip,-3,11)})
  fill(layer,light,{add(tip,-1,1),add(tip,-7,5),add(tip,-10,12),add(face,-8,-5),add(face,-8,-3),add(tip,-5,11)})
  if back then
    shape(layer,dark,face,{1,-7,8,-5,9,3,6,9,1,12,-1,9,3,3})
    shape(layer,steel,face,{-7,1,-3,4,-1,9,-4,7,-7,4})
    shape(layer,light,face,{-7,-2,-3,0,-3,2,-7,1})
  elseif profile then
    local side=v<0 and -1 or 1
    shape(layer,dark,face,{-7,-1,4,-5,9,-2,8,2,7,8,4,12,-3,8,-5,4},side)
    shape(layer,ink,face,{1,0,10,-3,9,1,6,3,7,8,4,11,4,4},side)
    shape(layer,light,face,{0,-1,10,-4,10,-2,3,0},side)
    shape(layer,steel,face,{-5,0,0,3,3,11,-2,7},side)
  else
    shape(layer,dark,face,{-10,-3,-4,-2,nose,1,8,-4,10,-3,8,5,nose*.68,13,-7,6})
    shape(layer,ink,face,{-9,-2,nose,2,9,-3,8,0,nose+2,5,nose+1,11,nose-2,11,nose-3,5,-7,1})
    shape(layer,light,face,{-10,-3,-5,-2,nose,2,nose,4,-6,1,-9,-1})
    shape(layer,steel,face,{nose,2,9,-4,10,-3,8,-1,nose+1,5,nose+1,12,nose-1,13})
    shape(layer,glint,face,{nose-1,4,nose+1,4,nose+1,10,nose,13})
  end
end

local function shoulder(layer,p,side,spike,bright,spread)
  local outer=spike and 12 or 18
  local tip=spike and -14 or -5
  local bevel=spike and 5 or 10
  shape(layer,ink,p,{-5,-5,1,-7,bevel,-7,outer*spread,tip, (outer-3)*spread,tip+6,8,5,3,10,-5,6},side)
  shape(layer,bright and steel or shade,p,{-4,-4,2,-6,bevel,-6,(outer-1)*spread,tip+1,(outer-4)*spread,tip+6,7,4,2,7,-3,4},side)
  shape(layer,bright and light or steel,p,{1,-5,bevel,-6,(outer-1)*spread,tip+1,(outer-5)*spread,tip+5,7,0,4,2},side)
  shape(layer,bright and shade or dark,p,{-4,-1,1,1,6,1,4,5,2,8,-3,6},side)
end

-- Per pose: [leading foot advance, trailing foot advance, lifts, hip drop,
-- torso lean, trailing cloth, guard roll, both foot contact modes].
local stride={
  { 13,-12,0,2,0, 2,-2,-3,"flat","toe"},
  { 11,-14,0,1,2, 3,-4,-4,"flat","toe"},
  {  6,-11,0,5,3, 4,-6,-3,"flat","lift"},
  {  0, -6,0,8,1, 3,-7,-1,"flat","lift"},
  { -5,  1,0,9,-1,2,-5, 1,"flat","lift"},
  {-10,  9,1,5,-1,2,-3, 2,"toe","lift"},
  {-12, 13,2,0,0, 2,-2, 3,"toe","flat"},
  {-14, 11,1,0,2, 3, 1, 4,"toe","flat"},
  {-11,  6,5,0,3, 4, 3, 3,"lift","flat"},
  { -6,  0,8,0,1, 3, 4, 0,"lift","flat"},
  {  1, -5,9,0,-1,2, 4,-1,"lift","flat"},
  {  9,-10,5,1,-1,2, 1,-2,"lift","toe"}
}
local guard={
  {0,0,0,0,0,0,0,0}, {0,0,0,0,0,0,1,-1}, {0,0,0,0,-1,0,2,-1},
  {0,0,0,0,-1,0,0,0}, {0,0,0,0,0,0,-1,1}, {0,0,0,0,0,0,-1,0}
}
-- The blade azimuth makes a full turn from -90 to 270. At tick 4 the
-- existing circular hit resolves. The extended pass travels over ticks 4–10.
-- Columns: blade azimuth, torso yaw, hip drop, torso drive, grip height,
-- blade pitch, extension, cloth lag, boot spread.
local swing={
  { -48,-13,1,-2,51,-6,18, -2,1},
  { -75,-30,4,-5,59, 4,19, -6,3},
  { -90,-48,6,-7,62,11,20, -9,4},
  { -45,-27,5,-4,57, 4,24,-13,5},
  {  10,  8,2, 1,53,-2,25,-15,5},
  {  65, 54,1, 4,52,-4,25,-13,5},
  { 125,104,1, 6,53,-1,24, -6,4},
  { 185,165,2, 4,53, 3,25,  3,3},
  { 230,219,3, 2,51,-2,24, 10,3},
  { 270,278,5, 0,48,-7,22, 14,2},
  { 290,328,5,-2,46,-13,20,10,2},
  { 306,350,3,-1,47,-17,18, 6,1},
  { 315,358,1, 0,49,-19,18, 2,0},
  { 315,360,0, 0,50,-20,18, 0,0}
}
local injury={
  {3,-4,15,-14,18,-6}, {7,-8,25,-9,19,-10},
  {6,-6,18,-11,18,-6}, {4,-4,11,-15,18,3},
  {2,-2,5,-19,18,3}, {0,0,0,-20,18,0}
}
local bootTurn={0,0,0,0,8,20,38,54,52,42,29,15,5,0}
local states={
  {id="idle", label="Repouso", ticks={14,8,9,8,12,16}, loop=true},
  {id="walk", label="Caminhada", ticks={5,4,4,4,4,4,5,4,4,4,4,4}, loop=true},
  {id="attack", label="Ataque", ticks={2,1,1,1,1,1,1,1,1,1,2,2,3,4}, loop=false},
  {id="hurt", label="Dano", ticks={2,3,3,3,3,4}, loop=false}
}
local directions={
  {id="down", label="frente", angle=pi/2},
  {id="left", label="esquerda", angle=pi},
  {id="up", label="costas", angle=pi*1.5},
  {id="right", label="direita", angle=0}
}

local function previewDelay(state, index, elapsed)
  -- GIF and web players quantize to centiseconds and may stretch 10 ms
  -- frames. Keep the turn at game speed by distributing those roundings.
  if state.id=="attack" then
    return ({3,2,2,2,2,2,2,2,2,2,3,3,5,45})[index]
  end
  local start=math.floor(elapsed*100/60+.5)
  local finish=math.floor((elapsed+state.ticks[index])*100/60+.5)
  return finish-start+(state.id=="hurt" and index==#state.ticks and 35 or 0)
end

local function drawPose(state,index,facing)
  images={}
  for i=1,#layers do images[i]=Image(sprite.spec) end
  local pose=state=="walk" and stride[index] or guard[state=="idle" and index or 1]
  local drop,drive,cloth,roll=pose[5],pose[6],pose[7],pose[8]
  local yaw=facing
  local rightGuard=math.cos(facing)>.9
  local rearGuard=math.sin(facing)<-.9
  local guardOffset=rightGuard and 72 or 0
  local bladeAngle=facing-pi/4+math.rad(guardOffset)+roll*.025
  -- Keep the resting blade in view in side and back guards.
  local guardPitch=rearGuard and 2 or -24
  local pitch, reach, gripHeight, spread=guardPitch,18,53,0
  local strike=state=="attack" and index<#swing and swing[index]
  if strike then
    local guardBlend=({.68,.32,0,0,0,0,0,0,0,0,.19,.45,.80,1})[index]
    bladeAngle=facing+math.rad(strike[1]+guardOffset*guardBlend)
    yaw=facing+math.rad(strike[2])
    drop,drive,gripHeight,pitch,reach,cloth,spread=strike[3],strike[4],strike[5],strike[6],strike[7],strike[8],strike[9]
    if index>=13 then
      pitch=index==13 and guardPitch+2 or guardPitch
      gripHeight=index==13 and 52 or 53
    end
  elseif state=="hurt" and index<#injury then
    local hit=injury[index]
    drop,drive=hit[1],hit[2]
    yaw=facing+math.rad(hit[3])
    bladeAngle=bladeAngle+math.rad(hit[3]*.95)
    pitch,reach,cloth=hit[4]+(guardPitch+24)*.6,hit[5],hit[6]
    if index==6 then pitch=guardPitch end
    gripHeight=53-drop
  end
  local fx,fy=math.cos(yaw),math.sin(yaw)
  local initialX,initialY=math.cos(facing),math.sin(facing)
  local rx,ry=fy,-fx
  local function project(x,y,z) return pt(PX+x,PY+y*.56-z) end
  local function body(side,forward,height)
    return project(rx*side+fx*(forward+drive),ry*side+fy*(forward+drive),height-drop)
  end
  local hip=body(0,0,52)
  local chest=body(0,2,74)
  local tilt=drive*.55
  local helm=add(body(0,3,81),initialX*tilt,0)
  local near=ry<-.07 and -1 or 1
  local half=7
  for _,s in ipairs({-near,near}) do
    local lead=s==1 and 1 or 2
    local advance,lift=pose[lead],pose[lead+2]
    local footYaw=facing
    local side=s*(half+spread)
    local pivotAngle=strike and math.rad(bootTurn[index]) or 0
    local footX=initialY*side+initialX*(advance+s*math.abs(initialX)*4)
    local footY=-initialX*side+initialY*advance
    if strike and s~=near then
      local step=math.sin(pivotAngle)*5
      footX=footX+initialX*step
      footY=footY+initialY*step
      lift=math.sin(pivotAngle)*3
      footYaw=footYaw+pivotAngle
    end
    local foot=project(footX,footY,4+lift)
    local ankle=add(foot,-math.cos(footYaw)*2,-2)
    local thigh=body(s*half,0,52)
    local knee=lerp(thigh,ankle,.53)
    knee=add(knee,initialX*(3+lift*.55),initialY*1.1-lift*.52)
    local layer=s==near and 4 or 3
    limb(layer,thigh,knee,5.6,s==near,false)
    boots(layer,knee,ankle,foot,footYaw,s==near,pose[8+lead] or "flat")
  end

  local sideCloth=body(-9,-2,51)
  local tailX=cloth*.85-initialX*(state=="walk" and 5 or 0)
  if math.abs(rx)<.4 then tailX=tailX-initialX*6 end
  local tailY=math.abs(cloth)*.35
  local tc=near==1 and 2 or 5
  shape(tc,ink,sideCloth,{-5,-3,4,-5,8,1,7+tailX*.3,10,7+tailX,24-tailY,2+tailX*.7,19-tailY,
    -1+tailX,31-tailY,-3+tailX*.35,19,-9+tailX*.55,22,-8,7})
  shape(tc,red,sideCloth,{-4,-2,3,-4,6,1,5+tailX*.3,10,5+tailX,21-tailY,2+tailX*.7,17-tailY,
    -1+tailX,28-tailY,-3+tailX*.35,16,-8+tailX*.55,20,-7,7})
  shape(tc,scarlet,sideCloth,{-3,-1,2,-2,1,5,-2+tailX*.54,15,-6+tailX*.55,19,-5,8})
  shape(tc,wine,sideCloth,{4,0,6,2,5+tailX*.3,10,4+tailX,20-tailY,1+tailX*.45,11,2,6})

  local angleX,angleY=math.cos(bladeAngle),math.sin(bladeAngle)
  local horizontal,vertical=angleX,angleY*.57-pitch/68
  local apparent=math.sqrt(horizontal*horizontal+vertical*vertical)
  local vx,vy=horizontal/apparent,vertical/apparent
  local length=math.max(42,59*apparent)
  local grip=project(fx*drive+angleX*reach,fy*drive+angleY*reach,gripHeight)
  local grips={add(grip,-vx*5,-vy*5),add(grip,vx*4,vy*4)}
  local swordRear=angleY<-.42
  local armParts={}
  for _,s in ipairs({-near,near}) do
    local sh=body(s*12,0,73)
    local hand=grips[s==1 and 1 or 2]
    local elbow=lerp(sh,hand,.53)
    elbow=add(elbow,(math.abs(rx)>.36 and s*rx or -fx)*8,
      (s==near and 6 or 3)+(strike and index>=4 and index<=10 and -3 or 0))
    local armLayer=s==near and 9 or 3
    if s==near and swordRear then armLayer=6 end
    limb(armLayer,sh,elbow,s==near and 5.1 or 4.3,s==near,false)
    limb(armLayer,elbow,hand,s==near and 5.6 or 4.7,s==near,true)
    armParts[s]={sh=sh,hand=hand}
  end

  local chestWidth=.66+.34*math.abs(fy)
  local xLean=(chest.x-hip.x)*.35
  local function torso(color,coords) shape(6,color,chest,coords,chestWidth) end
  torso(ink,{-14,-8,-5,-11,8,-10,14,-6,15,7,10,14,8,21,9,26,4,29,-8,28,-11,22,-9,16,-15,7})
  torso(dark,{-13,-6,-5,-9,8,-8,13,-5,13,6,9,12,7,21,7,25,4,27,-7,26,-9,22,-7,16,-13,6})
  local back=fy<-.4
  local profile=math.abs(fx)>.73
  if back then
    torso(shade,{-12,-5,-5,-8,0,-5,6,-8,12,-5,11,7,5,13,3,20,-2,23,-7,17,-9,9})
    torso(steel,{-12,-5,-4,-7,-1,-4,-2,10,-6,15,-9,8})
    torso(light,{-12,-5,-5,-7,-4,-5,-10,-3})
    torso(dark,{-1,-3,2,-4,2,10,7,7,3,17,0,20,-4,17,-2,10})
  elseif profile then
    local s=fx<0 and -1 or 1
    shape(6,shade,chest,{-12,-6,-2,-8,8,-5,13,0,12,6,4,13,-4,12,-10,7},chestWidth*s)
    shape(6,steel,chest,{-10,-6,-2,-7,8,-4,11,0,6,4,2,10,-3,7,-2,1},chestWidth*s)
    shape(6,light,chest,{-9,-6,-2,-7,7,-4,9,-2,4,-2,-2,-5},chestWidth*s)
  else
    torso(shade,{-13,-5,-6,-9,7,-8,13,-5,11,5,1,14,-9,9})
    torso(steel,{-12,-5,-5,-8,1,-5,2,9,-3,8,-11,4})
    torso(light,{-12,-5,-5,-8,0,-5,1,4,-3,2,-5,-3,-10,-3})
    torso(dark,{4,-4,12,-4,11,5,2,13,4,6})
  end
  for _,y in ipairs({13,18,22}) do
    local a=add(chest,xLean,y)
    shape(6,shade,a,{-9,-3,-2,0,1,2,8,-2,8,1,1,6,-7,3},chestWidth)
    shape(6,steel,a,{-8,-3,-1,1,1,3,-4,1,-8,-1},chestWidth)
  end
  shape(6,ink,hip,{-11,-1,8,-2,11,3,7,7,-7,6,-12,3})
  shape(6,bronze,hip,{-9,0,7,-1,8,1,-8,3})
  shape(6,gold,hip,{-9,0,-5,0,-5,4,-9,4})
  shape(6,dark,hip,{-8,1,-6,1,-6,3,-8,3})
  local collar=add(chest,0,-9)
  shape(6,ink,collar,{-12,-4,-9,-9,6,-8,11,-4,9,3,0,10,-7,7})
  shape(6,wine,collar,{-11,-4,-8,-8,5,-7,10,-4,8,3,0,9,-6,6})
  if back then
    shape(6,scarlet,collar,{-9,-5,-6,-7,6,-6,9,-4,3,-1,-3,0,-8,-2})
  else
    shape(6,red,collar,{-9,-6,-5,-8,4,-6,8,-4,5,2,0,8,-5,5})
    shape(6,scarlet,collar,{-8,-6,-5,-7,0,-4,4,-5,3,-1,0,2,-5,-1})
    shape(6,vermilion,collar,{-7,-6,-5,-6,-2,-4,0,-3,-5,-4})
  end
  for _,s in ipairs({-near,near}) do
    local layer=s==near and 9 or 3
    if s==near and swordRear then layer=6 end
    local screenSide=rx*s<-.15 and -1 or (rx*s>.15 and 1 or -initialX)
    if math.abs(screenSide)<.5 then screenSide=s end
    shoulder(layer,armParts[s].sh,screenSide,s==-1,s==near,.58+.42*math.abs(fy))
  end
  helmet(helm,yaw,tilt)

  local bladeTip=sword(swordRear and 1 or 8,grip,vx,vy,length, .79+.21*math.abs(vx))
  for _,s in ipairs({-near,near}) do
    gauntlet(swordRear and s~=near and 7 or 10,armParts[s].hand,math.atan(vy,vx),s==near)
  end

  if strike and index>=4 and index<=10 then
    local trail=images[11]
    local pale=app.pixelColor.rgba(184,213,239,185)
    local blue=app.pixelColor.rgba(106,148,193,78)
    -- Tapered pixel arc behind the moving edge. The unadorned blade remains visible.
    for i=0,29 do
      local a=bladeAngle-i*.027
      local r=reach + 59*(1-.002*i)
      local x=math.floor(bladeTip.x+math.cos(a)*r-angleX*(reach+59)+.5)
      local y=math.floor(bladeTip.y+(math.sin(a)*r-angleY*(reach+59))*.57+.5)
      if x>=1 and x<W-1 and y>=1 and y<H-2 then
        trail:drawPixel(x,y,pale)
        if i<20 then trail:drawPixel(x,y+1,blue) end
      end
    end
  end
end

local rectangles={}
local framesPerRow=10
local work={}
for _,state in ipairs(states) do
  rectangles[state.id]={}
  work[state.id]=Sprite(W*4,H,ColorMode.RGB)
end
local frame=0
for directionIndex,direction in ipairs(directions) do
  for _,state in ipairs(states) do
    local first=frame+1
    local rects={}
    rectangles[state.id][direction.id]=rects
    local preview=work[state.id]
    local previewLayer=preview.layers[1]
    local elapsed=0
    for i,ticks in ipairs(state.ticks) do
      frame=frame+1
      if frame>1 then sprite:newEmptyFrame() end
      sprite.frames[frame].duration=ticks/60
      drawPose(state.id,i,direction.angle)
      local composed=Image(sprite.spec)
      for n,img in ipairs(images) do
        if not img:isEmpty() then
          sprite:newCel(layers[n],frame,img,Point(0,0))
          composed:drawImage(img,Point(0,0))
        end
      end
      local px=(directionIndex-1)*W
      if directionIndex==1 then
        if i>1 then preview:newEmptyFrame() end
        preview.frames[i].duration=(previewDelay(state,i,elapsed)*10+.1)/1000
        local panel=Image(preview.spec)
        panel:drawImage(composed,Point(px,0))
        preview:newCel(previewLayer,i,panel,Point(0,0))
      else
        local cel=previewLayer:cel(i)
        local panel=cel.image:clone()
        panel:drawImage(composed,Point(px,0))
        cel.image=panel
      end
      elapsed=elapsed+ticks
      local sheetIndex=frame-1
      rects[#rects+1]=string.format('{"x":%d,"y":%d,"width":%d,"height":%d}',(sheetIndex%framesPerRow)*W,math.floor(sheetIndex/framesPerRow)*H,W,H)
    end
    local tag=sprite:newTag(first,frame)
    tag.name=state.label.."_"..direction.label
    tag.color=Color{r=state.loop and 92 or 184,g=state.loop and 149 or 83,b=118}
  end
end

sprite:saveAs(out.."/cavaleiro.aseprite")
for _,state in ipairs(states) do
  local preview=work[state.id]
  preview:saveCopyAs(out.."/"..string.lower(state.label).."-quatro-direcoes.gif")
end
local manifest=assert(io.open(out.."/cavaleiro.json","w"))
manifest:write(string.format([[
{
  "schema": "dungeon4fun.sprite.v1",
  "id": "player.cavaleiro",
  "image": "assets/sprites/player/cavaleiro.png",
  "cell": {"width": %d, "height": %d},
  "drawSize": {"width": %d, "height": %d},
  "sheet": {"width": %d, "height": %d},
  "pivot": {"x": %d, "y": %d},
  "defaultState": "idle",
  "states": {
]],W,H,math.floor(W*.3+.5),math.floor(H*.3+.5),W*framesPerRow,H*math.ceil(frame/framesPerRow),PX,PY))
for i,state in ipairs(states) do
  local timing=state.id=="attack" and '"events": {"strike": 4}, ' or ""
  manifest:write(string.format('    "%s": {"loop": %s, "frameDuration": 1, "frameDurations": [%s], %s"directions": {\n',
    state.id,tostring(state.loop),table.concat(state.ticks,", "),timing))
  for j,direction in ipairs(directions) do
    manifest:write(string.format('      "%s": [%s]%s\n',direction.id,table.concat(rectangles[state.id][direction.id],", "),j<#directions and "," or ""))
  end
  manifest:write("    }}"..(i<#states and "," or "").."\n")
end
manifest:write("  }\n}\n")
manifest:close()

