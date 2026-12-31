//	Reinder Nijhoff
//
//	11:38 6-2-01	-- bestand gemaakt
//

var POPUP_LC_WC=true
var POPUP_LC_WC_FUNC="LC_WC"
var POPUP_LC_WC_ICON="lib/images/icons/text.gif"

Q_LCen=true;
Q_LCEn=true;

function LC_WC( cmd, text )
{
	Q_LC.str+="|"+cmd+"|"+text.replace('|','')+"|";
}