//		Reinder Nijhoff	14:41 3-7-2002

var POPUP_ECDL2=true
var POPUP_ECDL2_FUNC="SwEcdl2"
var POPUP_ECDL2_ICON="lib/images/icons/ecdlkey.gif"

function SwEcdl2(keys, text)
{
	var keys=keys.replace(/ /g, "");
	var naelkaar=keys.split(",");
	var str="";

	for(var tl=0; tl<naelkaar.length; tl++) str+=ecdl_eval_keys_split_plus(naelkaar[tl], tl+1);
	if(text!="") str+="<br>"+text;
	Q_Tip.WF=true;
	SwTip(str);
	Q_Tip.WF=false;
}

function ecdl_eval_keys_split_plus(tekst, num)
{
	var font=Q_Tip.normalfont="<font style=\"font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-style: normal; font-weight: bold; color: #000000; text-decoration: none\" >";
	var str="<table border=0 cellspacing=0 cellpadding=0 bgcolor=#FFFFFF><tr>";
	str+="<td>"+font+"&nbsp;"+num+")&nbsp;</font></td>";

	var letters=tekst.split("+");
	for(var tl=0; tl<letters.length; tl++)
	{
		str+="<td>"+ecdl_draw_key(letters[tl])+"<td>";
		if(tl<letters.length-1) str+="<td>"+font+"&nbsp;+&nbsp;</font></td>";
	}
	str+="</tr></table>";
	return str;
}

function ecdl_draw_key(letter)
{
	var font=Q_Tip.normalfont="<font style=\"font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-style: normal; font-weight: bold; color: #000000; text-decoration: none\" >";

	var str='<table width="0%" border="0" cellspacing="0" cellpadding="0" bgcolor="#FFFFFF" background="lib/images/popup/key_back.gif"><tr><td rowspan="2"><img src="lib/images/popup/key_left.gif"></td><td height="32">';
	str+=font+letter+"</font>";
	str+='</td><td>&nbsp;</td><td rowspan="2"><img src="lib/images/popup/key_right.gif"></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></table>';

	return str;
}