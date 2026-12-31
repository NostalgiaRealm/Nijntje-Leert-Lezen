//	Reinder Nijhoff
//
//	11:36 29-1-02

function open_campus_Init()
{
	var width=550;
	var height=240;

	if(Q.FirstTime)
	{
		if(Q.Picture!="")
		{
			Q.Picpos=Q.Picpos||'top';
			if(Q.Picpos===true) Q.Picpos='left';
			if(Q.Picpos=='left'){var test = "<table class=iqi border=0 cellspacing=2 cellpadding=0 width=100%><tr><td class=iqi width=1% valign=texttop>"+Q.Picture+"</td><td class=iqi valign=texttop>\n"+Q.Vraag+"</td></tr></table>";}
			else if(Q.Picpos=='right'){var test = "<table class=iqi border=0 cellspacing=2 cellpadding=0 width=100%><tr><td class=iqi valign=texttop>\n"+Q.Vraag+"</td><td class=iqi width=1% valign=texttop>"+Q.Picture+"</td></tr></table>";}
			else if(Q.Picpos=='bottom'){var test = Q.Vraag+"<br>\n<center>"+Q.Picture+"</center>";}
			else {var test = "<center>"+Q.Picture+"</center><br>\n"+Q.Vraag;}
		}
		else var test=Q.Vraag;
		ChQ(mpc_switch_Replace(test));
	}
	Q.An=new Array();
	ChAn(InvoerTextArea(1),1);
	setF(1);
}


function mpc_switch_Replace(arg)
{
	while(arg.indexOf("%")>0)
	{
		tl1=arg.indexOf("%");
		tl2=arg.indexOf("%", tl1+1);
		if(tl1>=0 && tl2>=0)
		{
			arg=mpc_switch_replace_var(arg, arg.substr(tl1+1, tl2-tl1-1) );
		}
		else return arg;
	}
	return arg;
}

function mpc_switch_replace_var(str, val)
{
	var tf=true;
	eval('var bekend=typeof('+val.toLowerCase()+')')
//	IQI_alert(bekend);
	if(bekend=="undefined") tf=false;
//	IQI_alert(tf+'\n'+val);
	var st="";
	if(tf)
	{
		eval("var value="+val.toLowerCase());
		eval("var st=str.replace(/%"+val+"%/g,value );");
	}
	else
	{
		eval("var st=str.replace(/%"+val+"%/g,'' );");
	}
	return st;
}

function open_campus_Evaluate()
{
	var str=Q.An[1];

	IQI_alert(str);

	SwFbToF( true, "", "")
}
