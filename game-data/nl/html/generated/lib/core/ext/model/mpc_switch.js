//	Reinder Nijhoff
//
//    Extended by Robert van Straalen

DynAPI.include('core.ext.form.js')

function mpc_switch_Init()
{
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
		ChQ(test)
	}

	for( var tl=0; tl<Q.Op.length; tl++)
	{
		var val=false;
		eval("if("+(Q.Op[tl]+" ").toLowerCase()+"||false) val=true");
		if(val)
		{
			Hstr=Q.Fb[tl];
			Hstr=mpc_switch_Replace(Hstr);
			Q.MyFb=Hstr;	// Welke feedback is het geworden?
			if(Q.OpProcess[tl].indexOf("PRINTABLE=TRUE")!=-1)
			{
				Q.clean_fb = escape(Hstr.replace(/\#\@/g,"&"));
				Hstr="<div align='right'><a href='javascript:printen(Q.clean_fb)' onFocus='blur()'><img src='print.gif' border=0 alt='Print deze pagina uit'></a></div>"+Hstr;
			}
			ChAn(Hstr,1);
			return true;
		}
	}
}

function printen(str)
{
	var url = "printen.html?"+str;
	printwin=window.open(url,'printwin','width=600 height=500 scrollbars=yes');
	printwin.print();
	printwin.close();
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
//	alert(bekend);
	if(bekend=="undefined") tf=false;
//	alert(tf+'\n'+val);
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

function mpc_switch_Evaluate(fn,titel,fbstr)
{
	if(fn&&titel&&fbstr)
	{
		if(confirm("Wil je deze gegevens bewaren in je rugzak?")) savedata(fn,titel,fbstr);
	}	
	
	Q.HdQ2(true, false);
}
