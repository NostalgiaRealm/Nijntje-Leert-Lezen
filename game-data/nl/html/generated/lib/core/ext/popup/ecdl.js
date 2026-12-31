//		Reinder Nijhoff	15:45 5-6-02

var POPUP_ECDL1=true;
var POPUP_ECDL1_FUNC="SwEcdl_mn";
var POPUP_ECDL1_ICON="lib/images/icons/ecdlmouse.gif";
var POPUP_ECDL1_SHOWCIRCLE=true;


var coord="0,0";

Q_HdTipF+="clearTimeout(Q_Tip.timer);";

function SwEcdl_mn(img1, coord1, click, img2, coord2, img3, coord3, text, loop, play)
{
	if(!Q_TIPSOBER)
	{
		// eerst maken we de popup goed leeg.

		Q_Tip.timer=Q_Tip.timer||null;
		clearTimeout(Q_Tip.timer);
		Q_Tip.RAL();

		// set globale variabelen

		Q_Tip.img1 = img1;
		Q_Tip.coord1 = coord1;
		Q_Tip.click = click;
		Q_Tip.img2 = img2;
		Q_Tip.coord2 = coord2;
		Q_Tip.img3 = img3;
		Q_Tip.coord3 = coord3;

		Q_Tip.loop = loop;
		Q_Tip.play = play;
		
		// we krijgen een plaatje binnen met img ...

		Q_Tip.AL(img1, false, 0, 0, 0, 0);
		Q_Tip.menu=Q_Tip.LA.length-1;
	 	
		// we maken het tipscherm 300 breed en 200 hoog:

		var str=img1;
		if(text!="") str+="<br>"+text;

		Q_Tip.textdiv.IQIsetHTML(str);
		Q_Tip.LA[ Q_Tip.menu ].IQIsetHTML(img1);
		
		Q_Tip.WF=true;
		Q_Tip.scroll=false;
		Q_Tip.Resize()
		
		width=Q_Tip.LA[ Q_Tip.menu ].getContentWidth();
		height=Q_Tip.LA[ Q_Tip.menu ].getContentHeight();

		// hoe groot moet de popup?
		
		Q_Tip.LA[ Q_Tip.menu ].setSize(width, height);
	
		Q_Tip.click=click;
		SwEcdl_mn_setcoords(coord1);
	
		Q_Tip.AL("<img src=lib/images/popup/mouse.gif>", false, 95, 88);
		Q_Tip.mouse=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.mouse].moveTo(4,height-100);

		Q_Tip.AL("<img src=lib/images/popup/mouse_down.gif>", false, 95, 88);
		Q_Tip.mouse_down=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.mouse_down].moveTo(4,height-100);
		Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);

		Q_Tip.AL("<img src=lib/images/popup/mouse_right.gif>", false, 95, 88);
		Q_Tip.mouse_right=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.mouse_right].moveTo(4,height-120);
		Q_Tip.LA[Q_Tip.mouse_right].setVisible(false);

// het circeltje dat zichtbaar wordt bij klikken...
		Q_Tip.AL("<img src=lib/images/popup/circle.gif>", false, 17, 17);
		Q_Tip.circle=Q_Tip.LA.length-1;
		Q_Tip.LA[Q_Tip.circle].setVisible(false);
		if(!POPUP_ECDL1_SHOWCIRCLE) Q_Tip.LA[Q_Tip.circle].setHTML("");
// tot hier

		Q_Tip.AL("<img src=lib/images/popup/cursor.gif>", false, 20, 30);
		Q_Tip.cursor=Q_Tip.LA.length-1;


		okfnc = "HdTip();"
    		tipBtstr = "<div align='right'><!--Q_IMGBUTTON--><a href=\"javascript:"+okfnc+"\" "+Q_Status+">"+B_Stop+"</a></div>"
		replay = "Ecdl_mn_play_again();"
		if(Q_Tip.play=="true") tipBtstr=tipBtstr.replace("<!--Q_IMGBUTTON-->", "<a href=\"javascript:"+replay+"\" "+Q_Status+">"+B_Ok+"</a> ");
		
   		Q_Tip.buttondiv.IQIsetHTML(tipBtstr)

		pageY=is.ie ?pageY=document.body.scrollTop:pageY=window.pageYOffset
		if(Q_Verz) pageY=0
		Q_Tip.WF=true;
		Q_Tip.Resize()
		Q_Tip.maindiv.moveTo( Q_TIPL, pageY+Q_TIPR)
		Q_Tip.maindiv.setZIndex(2)
  		Q_Tip.Show()
		Q_Tip.WF=false;
		Ecdl_mn_animate_cursor(100, -1);
	}
}


function Ecdl_mn_play_again()
{
	Q_Tip.timer=Q_Tip.timer||null;
	clearTimeout(Q_Tip.timer);
	Ecdl_mn_animate_cursor(100, -1);
}


function SwEcdl_mn_setcoords(coord)
{
	if(coord!="")
	{
		if(coord.indexOf(",")>=0) var ar=coord.split(",");
		if(coord.indexOf("x")>=0) var ar=coord.split("x");
		if(coord.indexOf("X")>=0) var ar=coord.split("X");
		
		if(ar.length)
		{
			Q_Tip.left=IQI_parseInt(ar[0]);
			Q_Tip.top=IQI_parseInt(ar[1]);
		}
		else
		{
			Q_Tip.left=0;
			Q_Tip.top=0;
		}

		Q_Tip.target_left=Q_Tip.left;
		Q_Tip.target_top=Q_Tip.top;

		return true;
	}
	else return false;
}


function Ecdl_mn_animate_cursor(step, proc)
{
	var steps=75;
	var timeout=50;

	step++;
	if(step>steps) {
		proc++; 
		step=0;
		switch(proc)
		{	
			case 0:
				// de muis gaat naar de juiste plek..
				if(Q_Tip.img1) {
					Q_Tip.LA[Q_Tip.menu].IQIsetHTML(Q_Tip.img1);

					Ecdl_set_cursor(140,200);
					Q_Tip.old_x=140;
					Q_Tip.old_y=200;
					SwEcdl_mn_setcoords(Q_Tip.coord1)
					Q_Tip.target_x=Q_Tip.target_left;
					Q_Tip.target_y=Q_Tip.target_top;
				}
				else
				{
					step=100;
					proc=5;
				}
				break;
			case 1:
				if(Q_Tip.img2) {Q_Tip.LA[Q_Tip.menu].IQIsetHTML(Q_Tip.img2);}
				Q_Tip.LA[Q_Tip.circle].moveTo(Q_Tip.target_x-9, Q_Tip.target_y-9);

				step=50;
				break;
			case 2:
				// de muis gaat naar de juiste plek..		
				Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
				Q_Tip.LA[Q_Tip.mouse_right].setVisible(false);
				Q_Tip.LA[Q_Tip.circle].setVisible(false);


				if(Q_Tip.img2!="") {
				//	Q_Tip.LA[Q_Tip.menu].IQIsetHTML(Q_Tip.img2);
					SwEcdl_mn_setcoords(Q_Tip.coord2)
					Q_Tip.old_x=Q_Tip.target_x;
					Q_Tip.old_y=Q_Tip.target_y;
					Q_Tip.target_x=Q_Tip.target_left;
					Q_Tip.target_y=Q_Tip.target_top;
				}
				else
				{
					step=100;
					proc=5;
				}
				break;
			case 3:
				if(Q_Tip.img3) {Q_Tip.LA[Q_Tip.menu].IQIsetHTML(Q_Tip.img3);}
				Q_Tip.LA[Q_Tip.circle].moveTo(Q_Tip.target_x-9, Q_Tip.target_y-9);

				step=50;
				break;
			case 4:
				// de muis gaat naar de juiste plek..
				Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
				Q_Tip.LA[Q_Tip.mouse_right].setVisible(false);
				Q_Tip.LA[Q_Tip.circle].setVisible(false);


				if(Q_Tip.img3!="") {
				//	Q_Tip.LA[Q_Tip.menu].IQIsetHTML(Q_Tip.img3);
					SwEcdl_mn_setcoords(Q_Tip.coord3)
					Q_Tip.old_x=Q_Tip.target_x;
					Q_Tip.old_y=Q_Tip.target_y;
					Q_Tip.target_x=Q_Tip.target_left;
					Q_Tip.target_y=Q_Tip.target_top;
				}
				else
				{
					step=100;
					proc=5;
				}
				break;
			case 5:
				Q_Tip.LA[Q_Tip.circle].moveTo(Q_Tip.target_x-9, Q_Tip.target_y-9);
				
				step=50;
				break;
			case 6:
				// en weer terug naar het begin..
				Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
				Q_Tip.LA[Q_Tip.mouse_right].setVisible(false);
				Q_Tip.LA[Q_Tip.circle].setVisible(false);


				Q_Tip.old_x=140;
				Q_Tip.old_y=200;
				SwEcdl_mn_setcoords(Q_Tip.coord1)
				Q_Tip.target_x=Q_Tip.target_left;
				Q_Tip.target_y=Q_Tip.target_top;

				step=60;
				break;
		}
	}
	if(proc>6 && Q_Tip.loop=="true") {proc=-1;step=100;}
	Q_Tip.timer=setTimeout("Ecdl_mn_animate_cursor("+step+","+proc+");", timeout);

	if(Q_Tip.LA.length)
	{
		switch(proc)
		{
			case 0:	//		naar coord1 gaan..
				Ecdl_set_cursor((step/steps)*Q_Tip.target_x+(1-(step/steps))*Q_Tip.old_x,
				    (step/steps)*Q_Tip.target_y+(1-(step/steps))*Q_Tip.old_y)
				break;
			case 1:	//		boven knop..
				// de muis voert een click, dubbelclik of rightklik uit..
			
				if(step==50 || step==65) // aanzetten knop 
				{
					if(Q_Tip.click.indexOf("left")>-1) Q_Tip.LA[Q_Tip.mouse_down].setVisible(true);
					if(Q_Tip.click.indexOf("right")>-1) Q_Tip.LA[Q_Tip.mouse_right].setVisible(true);
					Q_Tip.LA[Q_Tip.circle].setVisible(true);
				}
				if(step==60) // uitzetten knop
				{
					if(Q_Tip.click.indexOf("double")>-1)
					{
						Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
						Q_Tip.LA[Q_Tip.mouse_right].setVisible(false);
						Q_Tip.LA[Q_Tip.circle].setVisible(false);
					}
				}
				break;
			case 2:	//		naar coord2 gaan..
				Ecdl_set_cursor((step/steps)*Q_Tip.target_x+(1-(step/steps))*Q_Tip.old_x,
				    (step/steps)*Q_Tip.target_y+(1-(step/steps))*Q_Tip.old_y)
				break;
			case 3:	//		boven knop..
				// de muis voert een click, dubbelclik of rightklik uit..
				
				if(step==50) // aanzetten knop 
				{
					Q_Tip.LA[Q_Tip.mouse_down].setVisible(true);
					Q_Tip.LA[Q_Tip.circle].setVisible(true);
				}
				if(step==70) // uitzetten knop
				{
					Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
					Q_Tip.LA[Q_Tip.circle].setVisible(false);
				}
				break;
			case 4:	//		naar coord3 gaan..
				Ecdl_set_cursor((step/steps)*Q_Tip.target_x+(1-(step/steps))*Q_Tip.old_x,
				    (step/steps)*Q_Tip.target_y+(1-(step/steps))*Q_Tip.old_y)
				break;
			case 5:	//		boven knop..
				// de muis voert een click, dubbelclik of rightklik uit..
				
				if(step==50) // aanzetten knop 
				{
					Q_Tip.LA[Q_Tip.mouse_down].setVisible(true);
					Q_Tip.LA[Q_Tip.circle].setVisible(true);
				}
				if(step==70) // uitzetten knop
				{
					Q_Tip.LA[Q_Tip.mouse_down].setVisible(false);
					Q_Tip.LA[Q_Tip.circle].setVisible(false);
				}
				break;
			case 6: //		time out..
				break;
		}			
	}
}

function Ecdl_set_cursor(x,y)
{
	Q_Tip.LA[Q_Tip.cursor].moveTo(x,y);
}