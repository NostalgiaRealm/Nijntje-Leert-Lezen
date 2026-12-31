//		Reinder Nijhoff	15:45 5-6-02

var POPUP_ECDL3=true
var POPUP_ECDL3_FUNC="SwEcdl3"
var POPUP_ECDL3_ICON="lib/images/icons/atom.gif"
var POPUP_ECDL3_SHOWCIRCLE=true;

Q_HdTipF+="clearTimeout(Q_Tip.timer);";

function SwEcdl3(icon)
{
	if(!Q_TIPSOBER)
	{
		Q_Tip.timer=Q_Tip.timer||null;
		clearTimeout(Q_Tip.timer);

		Q_Tip.RAL();

		Q_Tip.textdiv.IQIsetHTML("<img src=lib/images/popup/standard1.gif width=200 height=200>");

		Q_Tip.AL(icon, false, 100, 100);
		Q_Tip.icon=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.icon].moveTo(80,27);
		Q_Tip.LA[Q_Tip.icon].setVisible(true);
	
		Q_Tip.AL("<img src=lib/images/popup/mouse.gif>", false, 95, 88);
		Q_Tip.mouse=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.mouse].moveTo(4,110);
		Q_Tip.AL("<img src=lib/images/popup/mouse_down.gif>", false, 95, 88);
		Q_Tip.mouse_down=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.mouse_down].moveTo(4,110);
		Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);

// het circeltje dat zichtbaar wordt bij klikken...
		Q_Tip.AL("<img src=lib/images/popup/circle.gif>", false, 17, 17);
		Q_Tip.circle=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.circle].setVisible(false);
		if(!POPUP_ECDL3_SHOWCIRCLE) Q_Tip.LA[Q_Tip.circle].setHTML("");
// tot hier

		Q_Tip.AL("<img src=lib/images/popup/cursor.gif>", false, 20, 30);
		Q_Tip.cursor=Q_Tip.LA.length-1;

		okfnc = "HdTip();"
    		tipBtstr = "<div align='right'><!--Q_IMGBUTTON--><a href=\"javascript:"+okfnc+"\" "+Q_Status+">"+B_Ok+"</a></div>"
   		Q_Tip.buttondiv.IQIsetHTML(tipBtstr)

		pageY=is.ie ?pageY=document.body.scrollTop:pageY=window.pageYOffset
		if(Q_Verz) pageY=0
		Q_Tip.WF=true;
		Q_Tip.Resize()
		Q_Tip.maindiv.moveTo( Q_TIPL, pageY+Q_TIPR)
		Q_Tip.maindiv.setZIndex(2)
  		Q_Tip.Show()
		Q_Tip.WF=false;
		Ecdl3_animate_cursor(100, -1);
	}
}

function Ecdl_underline(str)
{
	var newstr="";
	var ul=false;

	for(var tl=0; tl<str.length; tl++)
	{
		if(str.charAt(tl)=="_")
		{
			ul=true;
		}
		else
		{
			if(ul) newstr+="<u>"+str.charAt(tl)+"</u>";
			else newstr+=str.charAt(tl);
			ul=false;
		}
	}
	return newstr;
}

function Ecdl3_animate_cursor(step, proc)
{
	var steps=100;
	var timeout=10;

	step++;
	if(step>steps) {proc++; step=0;
		switch(proc)
		{	
			case 0:
				Q_Tip.textdiv.IQIsetHTML("<img src=lib/images/popup/standard1.gif width=200 height=200>");
				Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
				Ecdl3_set_cursor(-200,-200);
				Q_Tip.old_x=140;
				Q_Tip.old_y=200;
				Q_Tip.target_x=84;
				Q_Tip.target_y=30;
				break;
			case 1:
				Q_Tip.LA[Q_Tip.circle].moveTo(Q_Tip.target_x-9, Q_Tip.target_y-9);
				
				Q_Tip.textdiv.IQIsetHTML("<img src=lib/images/popup/standard2.gif width=200 height=200>");
				Q_Tip.LA[Q_Tip.mouse_down].setVisible(true);				
				Q_Tip.LA[Q_Tip.circle].setVisible(true);
				step=50;
				break;
			case 2:
					Q_Tip.textdiv.IQIsetHTML("<img src=lib/images/popup/standard1.gif width=200 height=200>");
				Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
				Q_Tip.LA[Q_Tip.circle].setVisible(false);
		}
	}
	if(proc>1) proc=0;

	if(Q_Tip.LA.length)
	{
		switch(proc)
		{
			case 0:	//		omhoog gaan..
				Ecdl3_set_cursor((step/steps)*Q_Tip.target_x+(1-(step/steps))*Q_Tip.old_x,
				    (step/steps)*Q_Tip.target_y+(1-(step/steps))*Q_Tip.old_y)
				Q_Tip.timer=setTimeout("Ecdl3_animate_cursor("+step+","+proc+");", timeout);
				break;
			case 1:	//		boven knop..
				Q_Tip.timer=setTimeout("Ecdl3_animate_cursor("+step+","+proc+");", timeout);
				break;
			case 2:	//		omlaag gaan..
				Ecdl3_set_cursor((step/steps)*Q_Tip.target_x+(1-(step/steps))*Q_Tip.old_x,
				    (step/steps)*Q_Tip.target_y+(1-(step/steps))*Q_Tip.old_y)
				Q_Tip.timer=setTimeout("Ecdl3_animate_cursor("+step+","+proc+");", timeout);
				break;
		}			
	}
}

function Ecdl3_set_cursor(x,y)
{
	Q_Tip.LA[Q_Tip.cursor].moveTo(x,y);
}