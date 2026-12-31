//	Reinder Nijhoff
//
//	10:26 19-3-01	-- bestand gemaakt
//	09:44 28-10-2002	-- flash support toegevoegt
//

var POPUP_WAV=true;
var POPUP_WAV_FUNC="SwWav";
var POPUP_WAV_ICON="lib/images/icons/sound.gif";

function SwWav(arg1, arg2)
{
	arg2=arg2||'niks'

	arg1=arg1||'niks'	//	hack om vastloper te omzeilen
	arg2='niks'
	if(arg1!='niks')
	{
		if(arg2=='niks') Q_TIPHIDE=true;
		HdTip();
		Q_Tip.WF=true
		
		if(arg1.indexOf(".swf")<0)
		{	// echt een wav
			var arg="<EMBED SRC=\""+arg1+"\" HIDDEN=\"TRUE\" AUTOSTART=\"TRUE\" LOOP=\"FALSE\" NAME=\"firstSound\" MASTERSOUND>";
		}	// een flash
		else
		{
			var arg="<object classid=\"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000\" codebase=\"http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=4,0,2,0\" width=1 height=1>"
			arg+="<param name=movie value=\""+arg1+"\"><param name=quality value=high>"
			arg+="<embed src=\""+arg1+"\" quality=high pluginspage=\"http://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash\" type=\"application/x-shockwave-flash\" width=1 height=1>"
			arg+="</embed></object>"
		}
		SwTip(arg, arg2);
		Q_Tip.WF=false
	}
}
