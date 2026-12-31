//	Reinder Nijhoff	12:14 6-3-01
//
/*IQI|Item-ID.Model|INFO_2*//*Miffy Point and click | 01.00.10*//*IQI*/
/*IQI|Item-Info.Project|TEXTLINE_2*//*Neintje leert lezen 1906*//*IQI*/
/*IQI|Item-Info.Theme|TEXTLINE_2*//**//*IQI*/
/*IQI|Item-Info.Keywords|TEXTLINE_2*//**//*IQI*/
/*IQI|Item-Info.Skills|TEXTLINE_2*//**//*IQI*/
/*IQI|Item-Info.Level|LIST_2*//**//*IQI*/
/*IQI|Item-Info.Requirement code|TEXTLINE_2*//**//*IQI*/
/*IQI|Item-Info.User 1|TEXT_2*//**//*IQI*/
/*IQI|Item-Info.User 2|TEXT_2*//**//*IQI*/
/*IQI|Item-Info.User 3|TEXT_2*//**//*IQI*/
/*IQI|Item-Info.Description|HTML_1*//**//*IQI*/
/*IQI|Item-Info.Summary|TEXT_2*//*[0][Miffy Point and click][][p004050131q.swf][a|b|c|d|e]*//*IQI*/


DynAPI.include('core.ext.model.miffy_pointclick.js')

NewQ()

Q.QA[1].scroll = false 
Q.Vraag =/*IQI|Question.Question|SWF-FILE_0*/"media/p004050131q.swf"/*IQI*/
AddAn(Q.Vraag, "miffy_Aanwijs_Evaluate();")
Q.finalfb =/*IQI|Question.Final Feedback|SWF-FILE_1*/"media/p004050131e.swf"/*IQI*/
Q.wrongfb =/*IQI|Question.False Feedback|SWF-FILE_1*/""/*IQI*/

Q.ItemInfo=/*IQI|Item-ID.Info|INFO_4*/"|Keywords||Level||Project|Neintje leert lezen 1906|Requirement code||Skills||Summary|[0][Miffy Point and click][][p004050131q.swf][a|b|c|d|e]|Theme||User 1||User 2||User 3|"/*IQI*/
AddTip(/*IQI|Hint.Hint|HTML_1*/""/*IQI*/, "",/*IQI|Hint.can be opened|BOOLEAN_2*/true/*IQI*/,/*IQI|Hint.shown after error|BOOLEAN_2*/false/*IQI*/)
AddFileName(/*IQI|Item-ID.Filename|ITEM_0*/"p004050131.js"/*IQI*/)
AddFollowUp(/*IQI|Question.Follow Up|JS-FILE_2*/""/*IQI*/)
AddFollowUpTrue(/*IQI|Question.Follow Up after correct answer|JS-FILE_2*/""/*IQI*/)
AddFollowUpS(/*IQI|Question.Follow Up after Stop|JS-FILE_2*/""/*IQI*/)
AddFollowUpFalse(/*IQI|Question.Follow Up after not knowing correct answer|JS-FILE_2*/""/*IQI*/)
AddFollowUp1(/*IQI|Question.Follow Up after false answer|JS-FILE_2*/""/*IQI*/)

Q.ID=/*IQI|Item-ID.ID|INFO_4*/"6899123176119863033048006005006001"/*IQI*/

WriteQ("miffy_Aanwijs_Init();")

Q.Pattern = new Array()
Q.Fb = new Array()
Q.True = new Array()
Q.vv = new Array()
Q.Op = new Array()
Q.AantalKansen=0
Q.QA[1].dragable=false
Q.AKVG =Q_Grey-1

Q.Pattern =/*IQI|Question.Pattern|PATTERN_0*/"<img src=\"images/p00405013a.gif\" WIDTH=480 HEIGHT=415 >|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EEEEEEEEEEEEEEEEEEEEEEEEE|EAAAAAAEBBBBBCCCCCCEDDDDE|EAAAAAAEBBBBBCCCCCCEDDDDE|EAAAAAAEBBBBBCCCCCCEDDDDE|EAAAAAAEBBBBBCCCCCCEDDDDE|EEEEEEEEEEEEEEEEEEEEEEEEE|"/*IQI*/
Q.FinalFbPic=/*IQI|Question.Final Feedback Picture|PICTURE_0*/"<img src=\"images/p004050131.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Meta=/*IQI|Item-ID.Meta Tags|INFO_4*/""/*IQI*/

/*IQI#array|Option(0<num)*/
Q.Fb[/*IQI|num|IQIVAR*/0/*IQI*/] =/*IQI|Option(num).Feedback|SWF-FILE_0*/""/*IQI*/
Q.Op[/*IQI|num|IQIVAR*/0/*IQI*/] =/*IQI|Option(num).Option|PATTERNPOINT_0*/"a"/*IQI*/
Q.True[/*IQI|num|IQIVAR*/0/*IQI*/] =/*IQI|Option(num).Ok|BOOLEAN_0*/false/*IQI*/
/*#enddefarrayIQI*/
Q.Fb[0] =/*IQI|Option(0).Feedback|SWF-FILE_0*/"media/p004050131g.swf"/*IQI*/
Q.Op[0] =/*IQI|Option(0).Option|PATTERNPOINT_0*/"a"/*IQI*/
Q.True[0] =/*IQI|Option(0).Ok|BOOLEAN_0*/true/*IQI*/

Q.Fb[1] =/*IQI|Option(1).Feedback|SWF-FILE_0*/"media/p00405013wa.swf"/*IQI*/
Q.Op[1] =/*IQI|Option(1).Option|PATTERNPOINT_0*/"b"/*IQI*/
Q.True[1] =/*IQI|Option(1).Ok|BOOLEAN_0*/false/*IQI*/

Q.Fb[2] =/*IQI|Option(2).Feedback|SWF-FILE_0*/"media/p00405013wh.swf"/*IQI*/
Q.Op[2] =/*IQI|Option(2).Option|PATTERNPOINT_0*/"c"/*IQI*/
Q.True[2] =/*IQI|Option(2).Ok|BOOLEAN_0*/false/*IQI*/

Q.Fb[3] =/*IQI|Option(3).Feedback|SWF-FILE_0*/"media/p00405013wv.swf"/*IQI*/
Q.Op[3] =/*IQI|Option(3).Option|PATTERNPOINT_0*/"d"/*IQI*/
Q.True[3] =/*IQI|Option(3).Ok|BOOLEAN_0*/false/*IQI*/

Q.Fb[4] =/*IQI|Option(4).Feedback|SWF-FILE_0*/"media/p00405013w.swf"/*IQI*/
Q.Op[4] =/*IQI|Option(4).Option|PATTERNPOINT_0*/"e"/*IQI*/
Q.True[4] =/*IQI|Option(4).Ok|BOOLEAN_0*/false/*IQI*/
/*#endarrayIQI*/

/*IQI#array|Popup(0<num<100)*/
Q.Popup[/*IQI|num|IQIVAR*/0/*IQI*/]=new QPopup(/*IQI|Popup(num).Popup|INFO_4*/""/*IQI*/)
Q.Popup[/*IQI|num|IQIVAR*/0/*IQI*/].event=/*IQI|Popup(num).Event|FEATURELIST_0*/""/*IQI*/
/*IQI|Popup(num).Type|LIST_0*//**//*IQI*/
/*IQI|Popup(num).ArgInfo0|INFO_4*//**//*IQI*/
/*IQI|Popup(num).ArgInfo1|INFO_4*//**//*IQI*/
Q.Popup[/*IQI|num|IQIVAR*/0/*IQI*/].args=/*IQI|Popup(num).ArgInfo2|INFO_4*/""/*IQI*/
/*IQI|Popup(num).Link|INFO_4*//*IQI*/
/*#enddefarrayIQI*/
Q.Popup[0]=new QPopup(/*IQI|Popup(0).Popup|INFO_4*/""/*IQI*/)
Q.Popup[0].event=/*IQI|Popup(0).Event|FEATURELIST_4*/""/*IQI*/
/*IQI|Popup(0).Type|LIST_0*//**//*IQI*/
/*IQI|Popup(0).ArgInfo0|INFO_4*//**//*IQI*/
/*IQI|Popup(0).ArgInfo1|INFO_4*//**//*IQI*/
Q.Popup[0].args=/*IQI|Popup(0).ArgInfo2|INFO_4*/""/*IQI*/
/*IQI|Popup(0).Link|INFO_4*//*IQI*/
/*#endarrayIQI*/

Q.QA[1].OnMouseDown = function(e)
{
	if(Q.Aantalkeren<Q_ATK) 
	if(e.x<Q.img_width)
	{
		Q.QA[1].LA[1].moveTo( e.x-10, e.y-10 )
		EndThink();
		miffy_Aanwijs_Calculate(e.x,e.y);
	}
}



