//	Reinder Nijhoff
//

function login_Init()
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
		ChQ(test);
	
	Q.RegScore = false;

	var str=InvForm(true)+"<table>";

	if(Q.AskFName)
	{
			str+="<tr><td class=iqi><font class=iqi>"+Q_loginFN+"</font></td><td>"+InvVeld(Q.Fields.length+1,20)+"<td></tr>";
			Q.Fields[ Q.Fields.length ]="#FirstName";
	}
	if(Q.AskLName)
	{
			str+="<tr><td class=iqi><font class=iqi>"+Q_loginLN+"</font></td><td>"+InvVeld(Q.Fields.length+1,20)+"<td></tr>";
			Q.Fields[ Q.Fields.length ]="#LastName";
	}
	if(Q.AskPass)
	{
			str+="<tr><td class=iqi><font class=iqi>"+Q_loginPass+"</font></td><td>"+InvVeldPass(Q.Fields.length+1,20)+"<td></tr>";
			Q.Fields[ Q.Fields.length ]="#Pass";
	}
	if(Q.AskClass)
	{
			str+="<tr><td class=iqi><font class=iqi>"+Q_loginClass+"</font></td><td>"+InvVeld(Q.Fields.length+1,20)+"<td></tr>";
			Q.Fields[ Q.Fields.length ]="#Class";
	}
	if(Q.AskStudentID)
	{
			str+="<tr><td class=iqi><font class=iqi>"+Q_loginSID+"</font></td><td>"+InvVeld(Q.Fields.length+1,20)+"<td></tr>";
			Q.Fields[ Q.Fields.length ]="#ID";
	}


	for(var t1=0; t1<Q.Op.length; t1++)
	{
		if(Q.Op[t1]!="")
		{
			str+="<tr><td class=iqi><font class=iqi>"+Q.Op[t1]+"</font></td><td>"+InvVeld(Q.Fields.length+1,20)+"<td></tr>";
			Q.Fields[ Q.Fields.length ]=Q.Op[t1];
		}
	}

	ChAn(str+"</table></form>", 1);
	}

	for(var t1=0; t1<Q.Fields.length; t1++){ InvSetT(t1+1, ""); Q.An[t1+1]="";}
	Q.FrmNmb=1
}

function login_Evaluate()
{
	var ret=true;

	for(var tl=0; tl<Q.Fields.length; tl++)
	{
		var lc_code="";

		var name=Q.Fields[tl].replace(/\||\[|\]/g, '');
		var value=Q.An[tl+1].replace(/\||\[|\]/g, '');
		
		if(name=="#FirstName") lc_code="_FIRSTNAME_";
		if(name=="#LastName") lc_code="_LASTNAME_";
		if(name=="#Class") lc_code="_CLASS_";
		if(name=="#ID") lc_code="_STUDENTID_";

		if(lc_code=="")
		{
			Q_LC.Wr(name, value);
		}
		else
		{
			if(value=="") ret=false;
			Q_LC.Raw(lc_code+"="+value);
		}
	}
	if(ret) SwFbToF(true, Q_loginFB, "", "", "");
}