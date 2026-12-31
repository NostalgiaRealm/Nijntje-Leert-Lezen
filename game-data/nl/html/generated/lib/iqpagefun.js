var align = "left";
var nextpage;
var newwindow;
var screenstring;
var num=0;
var locatie;
var startok="true";
var item;
var fullscr="no";
var ts;
var ls;
var ws;
var hs;
var tb;
var mb;
var sb;
var sc;
var wp;
//alert(bodytag);


function checkstart()
{	
	if (checkLC=="true")
    {	
  
		if (location.hash=='#IQILC') 
    		startok="true";
    	else
    	{	startok="false";
			alert(checkLCmessage);
		}
	}
	else
		startok="true";
}


function yesno(intxt)
{	var result="no";
	if (intxt=="true")
		result="yes";
	return result;
}


function startnext(linkwin,linktpe,leftscreen,topscreen,widthscreen,heightscreen,toolbr,menubr,statusbr,scrollbr,winpos )
{  // alert(linkwin);
	checkstart();
    if (startok=="true")
    {	
 
		if (linktpe=="new window fullscreen (no taskbar)")
		{	fullscr="yes";
		}   
		else
		{	fullscr="no";
		}   
    
		if (linktpe=="new window full (effective)")
		{	widthscreen=screen.width-10;
    	    heightscreen=screen.height-55;
		}       
		if (linktpe=="new window 800 x 600 (effective)")
		{	widthscreen=790;
    	    heightscreen=545;
		}       
		if (linktpe=="new window 640 x 480 (effective)")
		{	widthscreen=630;
    	    heightscreen=435;
		}       
		if (winpos=="left")
		{
			leftscreen=0;
		}
		if (winpos=="left full height")
		{
			leftscreen=0;
			topscreen=0;
			heightscreen=screen.height-55;
		}
		if (winpos=="right")
		{
            leftscreen=(screen.width-10-widthscreen);
		}
		if (winpos=="right full height")
		{
            leftscreen=(screen.width-10-widthscreen);
			topscreen=0;
			heightscreen=screen.height-55;
		}
		if (winpos=="top")
		{
			topscreen=0;
		}
		if (winpos=="top full width")
		{
			topscreen=0;
			leftscreen=0;
			widthscreen=screen.width-10;
		}
		if (winpos=="center")
		{
    		topscreen=((screen.height-10-heightscreen)/2)-40;
            leftscreen=(screen.width-10-widthscreen)/2;
		}
		
        if (topscreen<0) topscreen=0;
        if (leftscreen<0) leftscreen=0;
        screenstring="scrollbars=" + yesno(scrollbr) + ", " +
        "menubar=" + yesno(menubr) + ", " + 
        "toolbar=" + yesno(toolbr) + ", " + 
        "statusbar=" + yesno(statusbr) + ", " + 
        "top=" + topscreen + ", " +
        "left=" + leftscreen + ", " +
        "width=" + widthscreen + ", " +
        "height=" + heightscreen + ", " +
        "fullscreen=" + fullscr;

//		alert(screenstring);
//		alert(linkwin);
//		alert(linktpe);
		if (linktpe.substr(0,3)=="new")
   			window.open(linkwin,'',screenstring, target='self');
		if (linktpe.substr(0,4)=="this")
			location=linkwin;
	}
}
