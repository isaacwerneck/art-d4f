-- Aseprite CLI: -b -script-param output=<this directory> -script animar-referencia.lua
local out=assert(app.params.output)
local W,H,PX,PY=320,240,160,195
local sprite=Sprite(W,H,ColorMode.RGB)
local names={"Espada distante","Membros distantes","Tecido distante","Juntas",
  "Pernas e botas","Bracos distantes","Armadura e gola","Tecido frontal",
  "Elmo","Espada proxima","Bracos e ombreiras","Maos na empunhadura","Rastro do corte"}
local layers={}
for i,name in ipairs(names) do
  local layer=i==1 and sprite.layers[1] or sprite:newLayer()
  layer.name=name
  layers[i]=layer
end

local function pt(x,y) return {x=x,y=y} end
local function bind(x,y) return pt(math.floor(x/4),math.floor(y/4)) end
local function add(p,x,y) return pt(p.x+x,p.y+y) end
local function between(a,b,t) return pt(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t) end
local function rgb(r,g,b,a) return app.pixelColor.rgba(r,g,b,a or 255) end
local pc=app.pixelColor
local outline=rgb(26,29,36)
local unlit=rgb(38,45,60)
local metal=rgb(71,83,105)
local bevel=rgb(124,139,167)
local shine=rgb(170,181,203)
local pi=math.pi
local sin,cos=math.sin,math.cos

local source=Image{fromFile=out.."/referencia-original.png"}
assert(source.width==452 and source.height==698,"O recorte deve usar o PNG aprovado.")
local pieces={}
local swordMask={156,313,179,319,204,348,226,329,261,340,268,353,252,366,239,370,
  254,379,260,402,419,687,400,692,171,440,175,412,133,421,139,372,170,353}
local function inside(x,y,polygon)
  local result=false
  for i=1,#polygon,2 do
    local j=i+2
    if j>#polygon then j=1 end
    local ax,ay,bx,by=polygon[i],polygon[i+1],polygon[j],polygon[j+1]
    if (ay>y)~=(by>y) and x<(bx-ax)*(y-ay)/(by-ay)+ax then result=not result end
  end
  return result
end
local function pieceAt(x,y,r,g,b)
  if (y>=397 and y<448 and x>=174) or (y>=448 and x>=207) then return "sword" end
  if y>=313 and inside(x,y,swordMask) and (y>=326 or (r>g*1.4 and r>b*1.6)) then return "sword" end
  if y<143 and x>=90 and x<157 then return "helmet" end
  if y<218 and x<95 then return "shoulderL" end
  if y<204 and x>=157 then return "shoulderR" end
  if y<175 and r>g*1.35 and r>b*1.35 then return "collar" end
  if y<287 and x<102 and y<235 then return "upperL" end
  if y<266 and x>150 and y<235 then return "upperR" end
  if y>=282 and y<=333 and x>=115 and x<=183 then return "hands" end
  if y>=230 and y<=298 and x<123 then return "foreL" end
  if y>=229 and y<=291 and x>=147 then return "foreR" end
  if y>=294 and y<=398 and x<=114 and (r>g*1.25 or x<88 or y<323) then return "cloth" end
  if y<319 then return "torso" end
  local side=x<125 and "L" or "R"
  if y<465 then return "thigh"..side end
  if y<649 then return "shin"..side end
  return "boot"..side
end

-- Sample the source pixel clusters on a four-pixel grid. Keep original colour
-- values, including the blue shadows, and remove the two ground contact marks.
local cutout=Image{width=113,height=175,colorMode=ColorMode.RGB}
for sy=0,source.height-1,4 do
  local y=math.min(sy+2,source.height-1)
  for sx=0,source.width-1,4 do
    local x=sx+2
    local color=source:getPixel(x,y)
    local r,g,b=pc.rgbaR(color),pc.rgbaG(color),pc.rgbaB(color)
    local green=g>r+2 and g>b+3
    local floor=(y>=666 and x<239 and (y>=678 or x<55 or (x>102 and x<150) or x>=203))
      or (x>340 and y>=683 and x<408)
    if y>7 and y<689 and x>=49 and x<=415 and not green and not floor then
      local name=pieceAt(x,y,r,g,b)
      local sample={x=sx//4,y=sy//4,c=color}
      pieces[name]=pieces[name] or {}
      table.insert(pieces[name],sample)
      cutout:drawPixel(sample.x,sample.y,color)
    end
  end
end
cutout:saveAs(out.."/base-recortada.png")

local images
local bounds={}
for name,pixels in pairs(pieces) do
  local b={left=200,top=200,right=0,bottom=0,colors={}}
  for _,p in ipairs(pixels) do
    b.left=math.min(p.x,b.left); b.right=math.max(p.x,b.right)
    b.top=math.min(p.y,b.top); b.bottom=math.max(p.y,b.bottom)
    b.colors[p.y*113+p.x]=p.c
  end
  bounds[name]=b
end
local bindPivot=bind(125,676)
local function standard(p)
  return pt(PX+p.x-bindPivot.x,PY-1+p.y-bindPivot.y)
end

local function material(color,name,sx,sy,view)
  if view=="front" then return color end
  if name=="helmet" and sy>=21 and sy<=34 then
    local r,b=pc.rgbaR(color),pc.rgbaB(color)
    if r>74 and b>r then
      if view=="back" then return sy<24 and metal or unlit end
      -- A side view exposes only the near edge of the visor.
      if sx<28 or sx>32 then return metal end
    end
    if view=="back" and sy>26 and sx>=29 and sx<=31 then return metal end
  end
  if name=="torso" and view=="back" then
    local r,b=pc.rgbaR(color),pc.rgbaB(color)
    if b>r+7 and r>78 then
      return sx<27 and metal or unlit
    end
  end
  return color
end

-- Rigid plates keep their pixel clusters. Endpoints determine rotation and
-- foreshortening independently for every forearm, shin and thigh.
local function paint(layer,name,origA,origB,a,b,crossScale,view)
  local tex=assert(bounds[name],name)
  local ax,ay=origB.x-origA.x,origB.y-origA.y
  local bx,by=b.x-a.x,b.y-a.y
  local lenA,lenB=math.sqrt(ax*ax+ay*ay),math.sqrt(bx*bx+by*by)
  ax,ay=ax/lenA,ay/lenA
  bx,by=bx/lenB,by/lenB
  local along=lenB/lenA
  local across=crossScale or 1
  local xmin,ymin,xmax,ymax=W,H,0,0
  for _,x in ipairs({tex.left-1,tex.right+1}) do
    for _,y in ipairs({tex.top-1,tex.bottom+1}) do
      local dx,dy=x-origA.x,y-origA.y
      local u,v=(dx*ax+dy*ay)*along,(-dx*ay+dy*ax)*across
      local px,py=a.x+u*bx-v*by,a.y+u*by+v*bx
      xmin=math.min(xmin,px); xmax=math.max(xmax,px)
      ymin=math.min(ymin,py); ymax=math.max(ymax,py)
    end
  end
  for y=math.floor(ymin),math.ceil(ymax) do
    for x=math.floor(xmin),math.ceil(xmax) do
      local u,v=((x-a.x)*bx+(y-a.y)*by)/along,(-(x-a.x)*by+(y-a.y)*bx)/across
      local sx,sy=math.floor(origA.x+u*ax-v*ay+.5),math.floor(origA.y+u*ay+v*ax+.5)
      local c=sx>=0 and sx<113 and tex.colors[sy*113+sx]
      if c then
        assert(x>1 and x<W-2 and y>1 and y<H-2,string.format("%s clipped at %d,%d",name,x,y))
        images[layer]:drawPixel(x,y,material(c,name,sx,sy,view))
      end
    end
  end
end

local function bridge(layer,a,b,width)
  local img=images[layer]
  local steps=math.max(1,math.ceil(math.max(math.abs(b.x-a.x),math.abs(b.y-a.y))))
  for i=0,steps do
    local p=between(a,b,i/steps)
    for yy=-width,width do for xx=-width,width do
      if xx*xx+yy*yy<=width*width then
        img:drawPixel(math.floor(p.x+.5)+xx,math.floor(p.y+.5)+yy,outline)
      end
    end end
  end
end

local nodes={
  hipL=bind(105,330),hipR=bind(146,330),kneeL=bind(98,449),kneeR=bind(159,450),
  ankleL=bind(88,646),ankleR=bind(165,646),toeL=bind(70,672),toeR=bind(187,672),
  shoulderL=bind(77,166),shoulderR=bind(174,173),elbowL=bind(88,242),elbowR=bind(169,242),
  wristL=bind(136,300),wristR=bind(158,307),neck=bind(122,136),chest=bind(123,197),
  waist=bind(122,301),head=bind(124,84),crest=bind(140,32),cloth=bind(99,315),
  hem=bind(76,381),grip=bind(151,310),tip=bind(412,683)
}
local stride={
  {18,-16,0,2,0,2,-2},{14,-19,0,2,3,3,-4},{8,-15,0,6,4,3,-7},
  {0,-8,0,10,3,3,-8},{-7,2,0,11,1,3,-5},{-13,12,2,6,1,2,-3},
  {-16,18,2,0,0,2,-1},{-19,14,2,0,3,3,2},{-15,8,6,0,4,3,5},
  {-8,0,10,0,3,3,7},{2,-7,11,0,1,3,5},{12,-13,6,2,1,2,2}
}
local idle={{0,0,0},{0,1,0},{1,2,1},{1,1,2},{0,0,1},{0,0,0}}
-- Azimuth, torso turn, compression, shoulder drive, grip reach, and lift.
-- The strike resolves on tick four. The blade travels around the body
-- through the next six poses, then lowers back into the original guard.
local swing={
  {-55,-14,1,-2,20,4},{-80,-28,4,-4,21,13},{-96,-43,7,-6,22,18},
  {-45,-24,6,-4,27,12},{12,12,2,2,34,6},{67,58,1,6,34,3},
  {126,107,1,8,32,4},{185,164,3,5,33,5},{237,218,5,2,31,6},
  {266,268,7,-1,29,3},{285,316,7,-4,25,0},{300,341,5,-3,21,-1},
  {315,355,2,-1,15,-1}
}
local hurt={{2,-2,4},{6,-8,12},{6,-7,8},{4,-5,6},{2,-2,3}}

local states={
  {id="idle",label="Repouso",ticks={14,8,9,8,12,16},loop=true},
  {id="walk",label="Caminhada",ticks={5,4,4,4,4,4,5,4,4,4,4,4},loop=true},
  {id="attack",label="Ataque",ticks={2,1,1,1,1,1,1,1,1,1,2,2,3,4},loop=false},
  {id="hurt",label="Dano",ticks={2,3,3,3,3,4},loop=false},
}
local directions={
  {id="down",label="frente",angle=0},{id="left",label="esquerda",angle=-pi/2},
  {id="up",label="costas",angle=pi},{id="right",label="direita",angle=pi/2}
}
local function previewDelay(state,index,elapsed)
  if state.id=="attack" then return ({3,2,2,2,2,2,2,2,2,2,3,3,5,45})[index] end
  return math.floor((elapsed+state.ticks[index])*100/60+.5)-math.floor(elapsed*100/60+.5)
    +(state.id=="hurt" and index==#state.ticks and 35 or 0)
end

local function drawPose(state,index,facing)
  images={}
  for i=1,#layers do images[i]=Image(sprite.spec) end
  local run=state=="walk" and stride[index]
  local hit=state=="hurt" and hurt[index]
  local strike=state=="attack" and swing[index]
  local breath=state=="idle" and idle[index] or idle[1]
  local neutral=not run and not hit and not strike and breath[1]==0 and breath[2]==0 and breath[3]==0
  local yaw=facing+(strike and math.rad(strike[2]) or hit and math.rad(hit[3]) or 0)
  local fox,foy=sin(yaw),cos(yaw)
  local faceX,faceY=sin(facing),cos(facing)
  local bodyDrop=run and run[5] or strike and strike[3] or hit and hit[1] or breath[2]
  local drive=run and run[6] or strike and strike[4] or hit and hit[2] or breath[1]
  local show=foy<-.52 and "back" or math.abs(fox)>.62 and "side" or "front"
  local wide=.67+.33*math.abs(foy)
  local mirror=foy<-.12 and -1 or 1
  local cross=wide*mirror

  local function torso(p,depth)
    local localX=p.x-bindPivot.x
    return pt(PX+localX*foy+fox*(depth+drive),
      PY-1+(p.y-bindPivot.y)+bodyDrop+foy*drive*.44-localX*fox*.37)
  end
  local function upper(p,depth)
    return torso(p,depth)
  end

  -- The approved three-quarter front view is the unposed source. Use the
  -- same layering for all its held frames, including the returns to guard.
  if facing==0 and neutral then
    local group={sword=10,helmet=9,torso=7,collar=7,cloth=8,hands=12}
    for name,list in pairs(pieces) do
      local layer=group[name] or (name:match("^thigh") or name:match("^shin") or name:match("^boot")) and 5 or 11
      for _,pixel in ipairs(list) do
        local p=standard(pixel)
        images[layer]:drawPixel(p.x,p.y,pixel.c)
      end
    end
    return
  end

  local legNear=faceX>=0 and "L" or "R"
  local armNear=fox>=0 and "L" or "R"
  local function leg(side,slot)
    local front=side=="L" and 1 or 2
    local advance=run and run[front] or 0
    local lift=run and run[2+front] or 0
    local extra=strike and math.sin((index-1)*pi/13)*4 or 0
    local sign=front==1 and -1 or 1
    local function floor(p,lifting)
      local x=p.x-bindPivot.x
      return pt(PX+x*faceY+faceX*(advance+sign*2)+sign*extra,
        PY-1+p.y-bindPivot.y+faceY*advance*.52-x*faceX*.46-lifting)
    end
    local hip=torso(nodes["hip"..side],0)
    local kneeBase=nodes["knee"..side]
    local ankle=floor(nodes["ankle"..side],lift)
    local toe=floor(nodes["toe"..side],lift)
    if math.abs(faceX)>.6 then
      toe.x=ankle.x+faceX*(sign==1 and 5 or 6)
      toe.y=ankle.y+5-(lift>4 and 1 or 0)
    end
    local knee=between(hip,ankle,.39)
    local origKnee=between(nodes["hip"..side],nodes["ankle"..side],.39)
    local flex=lift*.7
    knee.x=knee.x+faceX*flex+(kneeBase.x-origKnee.x)*faceY
    knee.y=knee.y+(kneeBase.y-origKnee.y)+faceY*flex*.40
    bridge(slot,add(hip,0,3),add(knee,0,3),2)
    bridge(slot,add(knee,0,1),add(ankle,0,-1),2)
    local width=(.83+.17*math.abs(faceY))*(faceY<-.3 and -1 or 1)
    paint(slot,"thigh"..side,nodes["hip"..side],kneeBase,hip,knee,width,show)
    paint(slot,"shin"..side,kneeBase,nodes["ankle"..side],knee,ankle,width,show)
    paint(slot,"boot"..side,nodes["ankle"..side],nodes["toe"..side],ankle,toe,width,show)
  end
  leg(legNear=="L" and "R" or "L",2)
  leg(legNear,5)

  local neck=upper(nodes.neck,0)
  local waist=upper(nodes.waist,0)
  paint(7,"torso",nodes.neck,nodes.waist,neck,waist,cross,show)
  paint(7,"collar",nodes.neck,nodes.waist,neck,waist,cross,show)
  local cloth=torso(nodes.cloth,0)
  local lag=run and run[7] or strike and sin(index*.45)*8 or hit and -hit[3]*.35 or breath[3]
  local hem=add(torso(nodes.hem,0),lag-faceX*(run and 4 or 0),-math.abs(lag)*.23)
  paint(show=="back" and 3 or 8,"cloth",nodes.cloth,nodes.hem,cloth,hem,.94*mirror,show)

  local head=upper(nodes.head,(show=="side") and 4 or 0)
  local crest=upper(nodes.crest,(show=="side") and 4 or 0)
  if math.abs(fox)>.62 then
    crest=add(head,fox*-3,crest.y-head.y)
  end
  paint(9,"helmet",nodes.head,nodes.crest,head,crest,cross,show)
  if show=="side" then
    local front=fox>0 and 1 or -1
    local edge=math.floor(head.x+.5)+front*4
    local ey=math.floor(head.y+.5)+3
    for t=0,5 do
      local x=edge+front*t
      local y=ey+(t//3)
      if pc.rgbaA(images[9]:getPixel(x,y))>0 then
        images[9]:drawPixel(x,y,outline)
        if pc.rgbaA(images[9]:getPixel(x,y-1))>0 then images[9]:drawPixel(x,y-1,t<3 and shine or bevel) end
      end
    end
  end

  local bladeA,bladeB,bladeBack
  if strike then
    local orbit=facing+pi/2+math.rad(strike[1])
    local horizontal,depth=cos(orbit),sin(orbit)
    local reach=strike[5]
    bladeA=pt(PX+horizontal*reach+fox*drive*.3,PY-82+depth*reach*.58-strike[6]+bodyDrop)
    local pitch=index>=10 and (index-9)*5 or index<4 and (4-index)*10 or 0
    bladeB=add(bladeA,horizontal*111,depth*75+pitch)
    bladeBack=depth<-.32
  elseif facing==0 then
    bladeA=add(standard(nodes.grip),drive,bodyDrop-(hit and hit[3]*.35 or 0))
    bladeB=add(standard(nodes.tip),drive+(hit and hit[3]*1.1 or run and run[7] or 0),
      bodyDrop-(hit and hit[3]*.23 or run and 7 or breath[3]))
  else
    local profile=math.abs(faceX)>.6
    bladeA=pt(PX+(profile and faceX*18 or -14)+faceX*drive,PY-80+bodyDrop-(hit and 4 or 0))
    bladeB=add(bladeA,profile and faceX*88 or -59,profile and 59 or -64)
    bladeBack=not profile
  end
  local bladeLayer=bladeBack and 1 or 10
  paint(bladeLayer,"sword",nodes.grip,nodes.tip,bladeA,bladeB,.9+.1*math.abs(faceY),show)

  local wristL,wristR
  if facing==0 and not strike then
    wristL=add(bladeA,nodes.wristL.x-nodes.grip.x,nodes.wristL.y-nodes.grip.y)
    wristR=add(bladeA,nodes.wristR.x-nodes.grip.x,nodes.wristR.y-nodes.grip.y)
  else
    local thickness=bladeB.x<bladeA.x and -1 or 1
    wristL=between(bladeA,bladeB,-.035)
    wristR=add(between(bladeA,bladeB,.033),-thickness,-1)
  end
  local function arm(side,layer)
    local sh,el,wa=nodes["shoulder"..side],nodes["elbow"..side],nodes["wrist"..side]
    local s=side=="L" and -1 or 1
    local shoulder=upper(sh,s)
    if show=="side" then shoulder.x=shoulder.x+(side==armNear and -fox*3 or fox*3) end
    local wrist=side=="L" and wristL or wristR
    local elbow
    if facing==0 and not strike then
      elbow=upper(el,0)
    else
      elbow=between(shoulder,wrist,.51)
      elbow=add(elbow,(s*foy*.6-fox*.85)*10,strike and 10 or 14)
    end
    bridge(layer,shoulder,elbow,3)
    bridge(layer,elbow,wrist,2)
    paint(layer,"upper"..side,sh,el,shoulder,elbow,.91*mirror,show)
    paint(layer,"fore"..side,el,wa,elbow,wrist,.94*mirror,show)
    local joint=add(shoulder,fox*2,18)
    paint(layer,"shoulder"..side,sh,add(sh,0,18),shoulder,joint,cross,show)
  end
  arm(armNear=="L" and "R" or "L",6)
  arm(armNear,bladeBack and 7 or 11)
  paint(12,"hands",nodes.wristL,nodes.wristR,wristL,wristR,1,show)

  if strike and index>=4 and index<=9 then
    local angle=facing+pi/2+math.rad(strike[1])
    local radius=strike[5]+95
    for i=0,28 do
      local a=angle-i*.023
      local x=math.floor(bladeB.x+(cos(a)-cos(angle))*radius+.5)
      local y=math.floor(bladeB.y+(sin(a)-sin(angle))*radius*.58+.5)
      if x>1 and x<W-2 and y>1 and y<H-2 then
        images[13]:drawPixel(x,y,rgb(177,200,232,math.floor(175-i*4)))
      end
    end
  end
end

local rectangles={}
local framesPerRow=8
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
]],W,H,math.floor(W*.2+.5),math.floor(H*.2+.5),W*framesPerRow,H*math.ceil(frame/framesPerRow),PX,PY))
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

