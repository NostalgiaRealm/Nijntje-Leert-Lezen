//		Reinder Nijhoff	1-11-2000
//
//	14:52 4-12-00	-- popup toegevoegd
//	16:23 1-11-00	-- bestand gemaakt
//

var POPUP_CHEM=true
var POPUP_CHEM_FUNC="SwChem"
var POPUP_CHEM_ICON="lib/images/icons/atom.gif"

var POPUP_CHEMPRE=true
var POPUP_CHEMPRE_FUNC="SwChemPre"
var POPUP_CHEMPRE_ICON="lib/images/icons/atom.gif"

var POPUP_PDB=true
var POPUP_PDB_FUNC="SwPDB"
var POPUP_PDB_ICON="lib/images/icons/atom.gif"

var moleculeDiv;

function SwPDB(naam, code)
{
	var scale=23;

	var tmpar=new Array();

	//IQI_alert(code);
	code=code=code||['leeg'];
	if(code[0]!='leeg')
	{	// er is iets.. dus ga een molecuul maken..
		for(var tl=0; tl<code.length; tl++)
		if(code[tl].indexOf('ATOM')!=-1 || code[tl].indexOf('HETATM')!=-1)
		{
			code[tl]=code[tl].replace(/\t/gi, ' ');
			while(code[tl].indexOf('  ')!=-1) code[tl]=code[tl].replace(/  /gi, ' ');
			var tmp=code[tl].split(' ');		
			var rep=/\d(\w+)/;	
			tmp[2]=tmp[2].replace(rep, '$1');
		//	IQI_alert(tmp[2]);
			var str=tmp[2].charAt(0)+','+(tmp[5]*scale)+','+(tmp[6]*scale)+','+(tmp[7]*scale);
			tmpar[tmpar.length]=str;
		}
		//IQI_alert(tmpar);
		Q_Tip.WF=true;
		SwChem(naam, tmpar);
	}
}

function SwChemPre(naam, code)
{
	var scale=23;
	var tmpar=new Array();

	//IQI_alert(code);
	code=pdb_mol[code]||'leeg';
	if(code!='leeg')
	{	// er is iets.. dus ga een molecuul maken..
		code=code.split("#");

		for(var tl=0; tl<code.length; tl++)
		{
			var tmp=code[tl].split('$');
			if(code[tl].length>3)
			{
				var str=tmp[0].charAt(0)+','+(tmp[1]*scale)+','+(tmp[2]*scale)+','+(tmp[3]*scale);
				tmpar[tmpar.length]=str;
			}
		}
		//IQI_alert(tmpar);
		Q_Tip.WF=true;
		SwChem(naam, tmpar);
	}
}

function SwChem(naam, tekst, width, height)
{
	HdTip()
	Q_Tip_Hide_Hide();
	var txt, main;
	var width=width||390;
	var height=height||200;

	Q_TIPSOBER?txt=Q_Tip_Hide:txt=Q_Tip.textdiv;
	Q_TIPSOBER?main=Q_Tip_Hide:main=Q_Tip.maindiv;

	// IQI_alert("test1");
	Q_Tip.RAL();
	if( (moleculeDiv||false)) moleculeDiv.remove();

	// IQI_alert("test2");

	if(Q_TIPSOBER) naam="<table width=100% border=0 cellspacing=0 cellpadding=0><tr align=top><td align=top>"+naam+"&nbsp;</td><td align=top width=1%><img src='lib/images/common/close.gif' width=10 height=10 border=0>&nbsp;</td></tr></table>";
	txt.IQIsetHTML("<img src='lib/images/atom/pixel.gif' width="+width+" height="+height+"><br><i>"+naam+"</i>");
	
	moleculeDiv = new wx_vectors(0,0,width,height);
	

	tekst=tekst||[''];
if (tekst[0]=='') tekst=['C,-50,-10,0','C,-20,10,0','C,20,-10,0','C,50,10,0','H,20,-30,20','H,20,-30,-20','H,-20,30,20','H,-20,30,-20','H,60,30,20','H,60,30,-20','H,-60,-30,20','H,-60,-30,-20','H,-70,10,0','H,70,-10,0'];
	var atoomarray=tekst

	// in centrum zetten..
	var xmin= 10000;
	var ymin= 10000;
	var zmin= 10000;
	var xmax=-10000;
	var ymax=-10000;
	var zmax=-10000;

	for(t1=0; t1<atoomarray.length; t1++)
	{
	   	coordarray=atoomarray[t1].split(',')
		if(coordarray.length==4)
		{
			var x=IQI_parseInt(coordarray[1])
			var y=IQI_parseInt(coordarray[2])
			var z=IQI_parseInt(coordarray[3])
			if(x<xmin) xmin=x;
			if(x>xmax) xmax=x;
			if(y<ymin) ymin=y;
			if(y>ymax) ymax=y;
			if(z<zmin) zmin=z;
			if(z>zmax) zmax=z;
	
		}
	}

	var xmid=(xmax-(-xmin))/2;
	var ymid=(ymax-(-ymin))/2;
	var zmid=(zmax-(-zmin))/2;
	
	for(t1=0; t1<atoomarray.length; t1++)
	{
	   coordarray=atoomarray[t1].split(',')
	   if(coordarray.length==4)
	   {
		   x=coordarray[1]-xmid;
		   y=coordarray[2]-ymid;
		   z=coordarray[3]-zmid;

	   if(coordarray[0]=='S') moleculeDiv.setDefaultImg('lib/images/atom/satoom.gif', 48, 48);
	   if(coordarray[0]=='H') moleculeDiv.setDefaultImg('lib/images/atom/hatoom.gif', 28, 28);
	   if(coordarray[0]=='O') moleculeDiv.setDefaultImg('lib/images/atom/oatoom.gif', 43, 43);
	   if(coordarray[0]=='C') moleculeDiv.setDefaultImg('lib/images/atom/catoom.gif', 47, 47);
	   if(coordarray[0]=='N') moleculeDiv.setDefaultImg('lib/images/atom/natoom.gif', 45, 45);
	   moleculeDiv.add(x,y,z);
	}
	}
	txt.addChild(moleculeDiv)

	okfnc = "HdTip();"
    	tipBtstr = "<div align='right'><!--Q_IMGBUTTON--><a href=\"javascript:"+okfnc+"\" "+Q_Status+">"+B_Ok+"</a></div>"
      Q_Tip.buttondiv.IQIsetHTML(tipBtstr)

	moleculeDiv.setVisible(true) 
	moleculeDiv.useMouse(true)
	moleculeDiv.start();

	eval(Q_SwTipF)

	if(Q_TIPSOBER)
	{
		Q_TIPSOBER=false;
		Q_Tip_Hide.setSize( Q_Tip_Hide.getContentWidth(), Q_Tip_Hide.getContentHeight());
		Q_Tip_Hide.setVisible(true);
		Q_Tip_Hide.setSize( Q_Tip_Hide.getContentWidth()+2, Q_Tip_Hide.getContentHeight()+2);
	}
	else
	{
		pageY=is.ie ?pageY=document.body.scrollTop:pageY=window.pageYOffset
		if(Q_Verz) pageY=0
		Q_Tip.Resize()
		Q_Tip.maindiv.moveTo( Q_TIPL, pageY+Q_TIPR)
		Q_Tip.maindiv.setZIndex(2)
  		Q_Tip.Show()
	}
}