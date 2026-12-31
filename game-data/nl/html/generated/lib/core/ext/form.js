//	Reinder Nijhoff
//
//	10:14 13-12-00	-- bestand gemaakt

var Q_ImgRadio = Q_ImgRadio||false;
var Q_ImgRadioChecked = Q_ImgRadioChecked||false;
var Q_ImgCheckBox = Q_ImgCheckBox||false;
var Q_ImgCheckBoxChecked = Q_ImgCheckBoxChecked||false;

function NewRadio()
{
	Q.Radio=new Array()
	Q.Radiotl=0
	Q.RadioUsed=new Array();
	for(var tl=0; tl<100; tl++) Q.RadioUsed[tl]=false;
}

function RadioB( num, sel, vink, ignore)
{
	Q.Radiotl++
	if(!ignore) Q.RadioUsed[num]=true;
	
	var str=RadioL(num, sel)
	if((vink||'niks')=='niks')
	{
		Q.Radio[num]=false
		if(sel) str+="<img onFocus=blur()  src="+(Q_ImgCheckBox||"lib/images/form/checkbox.gif")+" width=18 height=14 name='QQ_Img"+Q_ID+"Radio"+num+"' border=0 align=\"texttop\"></a>";
		else str+="<img onFocus=blur()  src="+(Q_ImgRadio||"lib/images/form/radio.gif")+" width=18 height=14 name='QQ_Img"+Q_ID+"Radio"+num+"' border=0 align=\"texttop\"></a>";
	}
	else
	{
		Q.Radio[num]=true
		if(sel) str+="<img onFocus=blur()  src="+(Q_ImgCheckBoxChecked||"lib/images/form/checkboxcheck.gif")+" width=18 height=14 name='QQ_Img"+Q_ID+"Radio"+num+"' border=0 align=\"texttop\"></a>";
		else str+="<img onFocus=blur()  src="+(Q_ImgRadioChecked||"lib/images/form/radiocheck.gif")+" width=18 height=14 name='QQ_Img"+Q_ID+"Radio"+num+"' border=0 align=\"texttop\"></a>";
	}
	return str;
}

function RadioL(num, sel)
{
	if(sel) var str="<a href=\"javascript:SlRadioB("+num+", "+sel+");EndThink();\" onMouseOver=\"self.status='';return true\">"+Q_Style
	else var str="<a href=\"javascript:ChkRadioB("+num+", "+sel+");EndThink();\" onMouseOver=\"self.status='';return true\">"+Q_Style
	return str;
}

function ChkRadioB(num)
{
	for(tl=0; tl<Q.Radio.length; tl++)
	{
		Q.Radio[tl]=false;
		if(Q.RadioUsed[tl]) IQI_swapImage('QQ_Img'+Q_ID+'Radio'+tl,'',Q_ImgRadio||'lib/images/form/radio.gif',1);
	}
	Q.Radio[num]=true
	IQI_swapImage('QQ_Img'+Q_ID+'Radio'+num,'',Q_ImgRadioChecked||'lib/images/form/radiocheck.gif',1);
}

function SlRadioB(num, sel)
{
	if(Q.Radio[num])
	{
		Q.Radio[num]=false
		if(sel) IQI_swapImage('QQ_Img'+Q_ID+'Radio'+num,'',Q_ImgCheckBox||'lib/images/form/checkbox.gif',1);
		else IQI_swapImage('QQ_Img'+Q_ID+'Radio'+num,'',Q_ImgRadio||'lib/images/form/radio.gif',1);
	}
	else
	{
		Q.Radio[num]=true
		if(sel) IQI_swapImage('QQ_Img'+Q_ID+'Radio'+num,'',Q_ImgCheckBoxChecked||'lib/images/form/checkboxcheck.gif',1);
		else IQI_swapImage('QQ_Img'+Q_ID+'Radio'+num,'',Q_ImgRadioChecked||'lib/images/form/radiocheck.gif',1);
	}
}