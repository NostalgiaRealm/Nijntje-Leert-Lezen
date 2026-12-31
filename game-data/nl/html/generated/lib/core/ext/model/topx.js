//	Reinder Nijhoff
//
//	11:53 16-1-02
//
//    Aangepast voor Campus door Robert van Straalen

var stapelz=0;
var bezet=new Array();
var aantal_vuilnis=0;
var aantal_stapel=0;

var Q_TopX_SL=Q_TopX_SL||10;			// De afstand tussen de stapeltjes en de linkerkant van vraag
var Q_TopX_ST=Q_TopX_ST||20;			// De afstand tussen bovenkant vuilnisbak en bovenkant vraag
var Q_TopX_SB=Q_TopX_SB||10;			// de breedte van de border (het verschil tussen kaartje en neerleg plek)
var Q_TopX_SW=Q_TopX_SW||120;			// de breedte van de neerleg plekken.
var Q_TopX_Spacer=Q_TopX_Spacer||10;	// de afstand tussen de neerleg plekken
var Q_TopX_AL=Q_TopX_AL||30;			// de afstand tussen linkerkant van vraag en de hoofdstapel
var Q_TopX_SpacerV=Q_TopX_SpacerV||Q_TopX_Spacer;	// verticale spacer: wil je niet altijd gelijk hebben aan de horizontale

function topx_Init()
{
	if(Q.FirstTime)
	{
		Q.swsp=Q_TopX_SW+Q_TopX_Spacer;
		Q.sw2=Q_TopX_SW/2;
		Q.Soort = Q.Soort||new Array()
		Q.CodeDis = Q.CodeDis||new Array()
		Q.Code = Q.Code||new Array()

		Q.width=(2*Q_TopX_SL)+Q.TopX*(Q.swsp)-Q_TopX_Spacer;
		Q.height=Q_TopX_ST+Q_TopX_SW*2+Q_TopX_Spacer*2;
		Q.height2=Q_TopX_ST+Q_TopX_SW*2+Q_TopX_SpacerV*2;
		//Maak ruimte voor de vraag..
		ChQ("<img src=\"lib/images/spacer.gif\" border=0 height="+Q.height2+" width="+Q.width+">", 1);

		// voeg de opties toe
		for(var tl=0; tl<Q.Op.length; tl++)
		{
			Q.QA[1].AL("<table width="+(Q_TopX_SW-2*Q_TopX_SB-2)+" height="+(Q_TopX_SW-2*Q_TopX_SB-2)+"><tr valign=top><td class=iqi valign=top>"+Q.Op[tl]+"</td></tr><tr height=10><td><center><number></center></td></tr></table>", true, (Q_TopX_SW-2*Q_TopX_SB), (Q_TopX_SW-2*Q_TopX_SB), "", "", "move", 1)
			obj=Q.QA[1].LA[ Q.QA[1].AantalLayers ];
			obj.moveTo(0, 0);
			obj.setBgColor(Q_PuzC);
			obj.code=Q.Soort[tl]||"";
			obj.xxhtml="<table width="+(Q_TopX_SW-2*Q_TopX_SB-2)+" height="+(Q_TopX_SW-2*Q_TopX_SB-2)+"><tr valign=top><td class=iqi valign=top>"+Q.Op[tl]+"</td></tr><tr height=10><td><center><number></center></td></tr></table>";
			Q.QA[1].WF=true

			myDrop=new EventListener(obj)
			myDrop.ondragend=function(e) {
				me=e.getTarget();
				topx_find_target(me);
			}
			myDrop.ondragstart=function(e) {
				me=e.getTarget();
				me.dragged=true;
				if(me.position=="stapel") aantal_stapel--;
				if(me.position=="vuilnis") aantal_vuilnis--;
			}
			myDrop.onmouseup=function(e) {
				me=e.getTarget();
				if(!me.dragged)
				{
					me.setZIndex(-me.getZIndex());
					if(me.position=="stapel") topx_orderstapel();
					else if(me.position=="vuilnis") topx_ordervuilnis();
					else topx_order_keuzestapel(me.position);
				}
				me.dragged=false;
			}
			obj.addEventListener(myDrop)
		}
		// er wordt gesorteerd in veldjes.. maak deze veldjes..
		for(tl=0; tl<Q.TopX; tl++)
		{
			Q.QA[1].AL("", null, Q_TopX_SW, Q_TopX_SW);
			Q.QA[1].LA[ Q.QA[1].AantalLayers ].moveTo(Q_TopX_SL+tl*(Q.swsp), Q_TopX_ST+Q_TopX_SpacerV+Q_TopX_SW);
			Q.QA[1].LA[ Q.QA[1].AantalLayers ].setBgColor("#00FF00");
			Q.QA[1].LA[ Q.QA[1].AantalLayers ].status="target"+tl;
			Q.QA[1].LA[ Q.QA[1].AantalLayers ].setZIndex(-10);
			Q.QA[1].WF=true
		}

		// tellertjes
		if(Q.StapelTeller||false){
		Q.QA[1].AL("", null, (Q.TopX*(Q_TopX_SW+Q_TopX_Spacer)), 30);
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].moveTo((0.5*Q_TopX_Spacer),230);
		var str = "<table width='100%' border=0><tr>";
		for(tl=1; tl<=Q.TopX; tl++)
		{
			str+="<td align='center' class='kaarttel'>- "+tl+" -</td>";
		}
		str+="</tr></table>";
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].IQIsetHTML(str);
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].setZIndex(20);
		Q.QA[1].WF=true;
		}

		// en de vuilnisbak..
		Q.QA[1].AL("", null, Q_TopX_SW, Q_TopX_SW);
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].moveTo((Q.width-Q_TopX_SW-Q_TopX_SL), Q_TopX_ST	);
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].setBgColor("#FF0000");
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].status="vuilnisbak";
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].setZIndex(0);
		Q.QA[1].WF=true
		// cijfer stapel..
		Q.QA[1].AL("", null, 40, 20);
		Q.stapelnummer=Q.QA[1].AantalLayers 
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].moveTo(Q_TopX_AL+(Q.sw2)-20, Q_TopX_ST-20);
		// cijfer vuilnis..
		Q.QA[1].AL("", null, 40, 20);
		Q.vuilnisnummer=Q.QA[1].AantalLayers 
		Q.QA[1].LA[ Q.QA[1].AantalLayers ].moveTo(Q.width-Q_TopX_SW-Q_TopX_SL+(Q.sw2)-20, Q_TopX_ST-20);
	}
	for(var tl=0; tl<Q.Op.length; tl++)
	{
		obj=Q.QA[1].LA[ tl+1 ];
		obj.position="stapel";
		obj.setBgColor(Q_PuzC)
		if(Q.Random) obj.setZIndex(IQI_parseInt(Math.random()*(Q_TopX_SW-2*Q_TopX_SB)));
		else obj.setZIndex(tl+100);
	}

	for(var tl=0; tl<Q.TopX; tl++)
	{
		bezet[tl]=false;
	}
	topx_orderstapel()
	topx_orderstapel(Q.Numbers)
}

function topx_maak_vrij(tl, me)
{
	for(var tl2=0; tl2<Q.Op.length; tl2++)
	{
		obj=Q.QA[1].LA[tl2+1];
		if(obj.position==tl)
		{
			tl2=Q.Op.length;
		}
	}
	me.position=tl;

	if(tl==(Q.TopX-1)) // meest rechtse kaartje
	{	// naar vuilnisbak
		obj.moveTo(Q.width-(Q_TopX_SL+Q_TopX_SW), Q_TopX_ST);
 		topx_find_target(obj);		
	}
	else
	{	// naar stapel
		obj.moveTo(Q_TopX_SL+Q_TopX_SB+(tl+1)*(Q.swsp), (Q_TopX_ST+Q_TopX_SB+Q_TopX_SpacerV+Q_TopX_SW));
		topx_find_target(obj);		
	}
}

function topx_find_target(me)	// wordt er op een hoopje gedropt?
{
	var x=me.getX();
	var y=me.getY();
	var drop=false;

	if(me.position!="stapel" && me.position!="vuilnis")	// lag op een bezet..
	{
		bezet[ me.position ]=false;
	}

	for(var tl=0; tl<Q.TopX; tl++)
	{
		if((	x>tl*(Q.swsp)-Q.sw2+Q_TopX_SL) && 
		   (	x<(tl+1)*(Q.swsp)-Q.sw2+Q_TopX_SL ))
		if(y>Q_TopX_ST+Q_TopX_SpacerV+Q_TopX_SW-40)
		{	// hij ligt op een stapeltje..
			me.moveTo(Q_TopX_SL+Q_TopX_SB+tl*(Q.swsp), (Q_TopX_ST+Q_TopX_SB+Q_TopX_SpacerV+Q_TopX_SW));
		// check of dit stapeltje al bezet is...
			if(Q.MeerOpStapel||false)
			{
				me.position=tl;
				topx_order_keuzestapel(tl);
			}
			else
			{
				if(bezet[tl])
				{
					topx_maak_vrij(tl, me);
				}
			}
			me.position=tl;
			drop=true;
			bezet[tl]=true;
		}
	}
	// check op vuilnisbak..
	if(x>(Q.width-Q_TopX_SW-Q_TopX_SL)-((Q_TopX_SW-2*Q_TopX_SB)/2) && x<(Q.width-Q_TopX_SW-Q_TopX_SL)+Q_TopX_SW)
	if(y>=0 && y<Q_TopX_SW+Q_TopX_ST)
	{
		me.moveTo(Q.width-Q_TopX_SW-Q_TopX_SL, Q_TopX_ST);
		me.position="vuilnis";
		drop=true;
		topx_ordervuilnis();
	}
	if(!drop)	// geen drop, dus kaartje gaat terug naar de stapel..
	{
		me.position="stapel";
		topx_orderstapel()
	}
	else topx_set_cijfers();
}

function topx_orderstapel(number)
{
	aantal_stapel=0;
	var plus=0;
	var xdest=Q_TopX_AL;
	var ydest=Q_TopX_ST+Q_TopX_SB;
	var tmpArray=new Array();

	for(var tl=0; tl<Q.Op.length; tl++)
	{
		obj=Q.QA[1].LA[tl+1];

		if(obj.position=="stapel")	// kaartje ligt op stapel
		{
		//	obj.moveTo(xdest, ydest);
			aantal_stapel++;
			tmpArray[tmpArray.length] = obj.getZIndex()+"#"+tl
		}
	}
	tmpArray.sort(topx_sort);
	for(var tl=0; tl<tmpArray.length; tl++)
	{
	//	IQI_alert(tmpArray[tl]);
		get=tmpArray[tl].split("#")[1];
		obj=Q.QA[1].LA[get*1+1];
		obj.setZIndex(tl+1);
		if(number) obj.IQIsetHTML( String(obj.xxhtml).replace('<number>', (tl+1)));
		obj.moveTo(xdest+plus, ydest+plus);
		plus-=2;
		if(plus<-6) plus=-6;
	}
	topx_set_cijfers();
}

function topx_ordervuilnis()
{
	aantal_vuilnis=0;
	var plus=0;
	var xdest=Q.width-Q_TopX_SW-Q_TopX_SL+Q_TopX_SB;
	var ydest=Q_TopX_ST+Q_TopX_SB;
	var tmpArray=new Array();

	for(var tl=0; tl<Q.Op.length; tl++)
	{
		obj=Q.QA[1].LA[tl+1];

		if(obj.position=="vuilnis")	// kaartje ligt op vuilnis
		{
			aantal_vuilnis++;
			tmpArray[tmpArray.length] = obj.getZIndex()+"#"+tl
		}
	}
	tmpArray.sort(topx_sort);
	for(var tl=0; tl<tmpArray.length; tl++)
	{
		get=tmpArray[tl].split("#")[1];
		Q.QA[1].LA[get*1+1].moveTo(xdest+plus, ydest+plus);
		Q.QA[1].LA[get*1+1].setZIndex(tl+1);
	//	IQI_alert((get*1+1)+" <-> "+(tl+1));
		plus-=2;
		if(plus<-6) plus=-6;
	}
	topx_set_cijfers();
}

function topx_set_cijfers()
{
	if(Q.Numbers)
	{
		if(aantal_vuilnis) Q.QA[1].LA[ Q.vuilnisnummer ].IQIsetHTML(aantal_vuilnis); else Q.QA[1].LA[ Q.vuilnisnummer ].IQIsetHTML("");
		if(aantal_stapel) Q.QA[1].LA[ Q.stapelnummer ].IQIsetHTML(aantal_stapel); else Q.QA[1].LA[ Q.stapelnummer ].IQIsetHTML("");
	}
}

function topx_sort(a, b)
{
	return a.split("#")[0]-b.split("#")[0];
}

function topx_Evaluate()
{
	anstr=Q.Comment+"<br><br>";

	if(Q.MeerOpStapel||false)
	{
		anstr+="<table border=0>";
		// ga codes evalueren...
		for(var tl1=0; tl1<Q.Code.length; tl1++)
		{
			eval('var '+Q.Code[tl1]+'=0;');

			for(var tl=0; tl<Q.TopX; tl++)
			for(var tl2=0; tl2<Q.Op.length; tl2++)
			{
				obj=Q.QA[1].LA[tl2+1];
				if(obj.position==tl && obj.code==Q.Code[tl1])
				{
					eval(Q.Code[tl1]+'+='+(Q.TopX-tl)+';');
				}
			}
			eval('var tmp='+Q.Code[tl1]);
			anstr+="<tr><td class=\"iqi\">"+Q.CodeDis[tl1]+"</td><td width=50>&nbsp;</td><td class=\"iqi\">"+tmp+"</td></tr>";
		}
		anstr+="</table>";
	}
	else
	{
		for(var tl=0; tl<Q.TopX; tl++)
		for(var tl2=0; tl2<Q.Op.length; tl2++)
		{
			obj=Q.QA[1].LA[tl2+1];
			if(obj.position==tl) anstr+=Q.Op[tl2]+"<br>";
		}
	}

	SwFbToF(true, anstr, "", "");
}

function topx_order_keuzestapel(number)
{
	//aantal_stapel=0;
	var plus=0;
	var xdest=Q_TopX_SL+Q_TopX_SB+number*(Q.swsp);
	var ydest=Q_TopX_ST+Q_TopX_SB+Q_TopX_SpacerV+Q_TopX_SW;

	var tmpArray=new Array();

	for(var tl=0; tl<Q.Op.length; tl++)
	{
		obj=Q.QA[1].LA[tl+1];

		if(obj.position==number)	// kaartje ligt op stapel
		{
			//aantal_stapel++;
			tmpArray[tmpArray.length] = obj.getZIndex()+"#"+tl
		}
	}
	tmpArray.sort(topx_sort);

	for(var tl=0; tl<tmpArray.length; tl++)
	{
		get=tmpArray[tl].split("#")[1];
		obj=Q.QA[1].LA[get*1+1];
		obj.setZIndex(tl+1);
		obj.moveTo(xdest+plus, ydest+plus);
		plus-=2;
		if(plus<-6) plus=-6;
//		IQI_alert(plus+'\n'+obj.xxhtml+'\n'+(xdest+plus)+'\n'+(ydest+plus));
	}
//	topx_set_cijfers();
}