//	Reinder Nijhoff
//
//	13:55 10-12-01

function o003_OpenStand_Init()
{
	o003_fotoherkennen()

	Q.popuptemp=Q.popuptemp||Q.Popup[0].args;
	Q.Popup[0].args=Q.popuptemp;
	Q.Popup[0].args=o003_replace(Q.Popup[0].args);

//	if(Q.FirstTime)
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
		ChQ(o003_replace(test))
	}
	if((Q.InvZin||1)==1)
	{
		Q.InvZin="_";
	}
	if((Q.blankl||1)==1) Q.blankl=0;
	ChAn(InvoerVeld(1,Q.blankl,Q.InvZin.split("_")[0],(Q.InvZin.split("_")[1]||" ")), 1);
	Q.An[1]="";
	InvSetT(1,"");
	if(!Q.swtxt) InvSetT(1, Q.crttxt);

	Q.Optemp=o003_replace(Q.Op);
	Q.Fbtemp=o003_replace(Q.Fb);
	if(top.myUser.niveau==0) IQI_alert(Q.Optemp)

	Q.QA[1].toolbar.reset();
	ToolbarPopup("QUESTION", "BUTTON", Q.QA[1].toolbar)
	Q.QA[1].toolbar.show();
}

function o003_OpenStand_Evaluate()
{
	if(Q_Score==true) score.antwstr( Q.An[1] )

	var returnw = open_match( Q.An[1], Q.Optemp, Q.Chk, Q.True, Q.extrasyn, Q.extranokern )

	tmpstf=Q.StFb;
	Q.StFb=o003_replace(Q.StFb);

	if(returnw>-1) SwFbToF( Q.True[ returnw ], Q.Fbtemp[ returnw ], Q.vv[ returnw ],'', returnw)
		else SwFbToF( false, "", "")

	Q.StFb=tmpstf;
}