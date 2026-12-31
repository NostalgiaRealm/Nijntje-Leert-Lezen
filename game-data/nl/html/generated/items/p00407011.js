//  Reinder Nijhoff	16:53 18-6-01
//
/*IQI|Item-ID.Model|INFO_2*//*Sort Color | 01.00.05*//*IQI*/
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
/*IQI|Item-Info.Summary|TEXT_2*//*[0][Sort Color][][p00407011q.swf][]*//*IQI*/

DynAPI.include('core.ext.model.miffy_color.js')

NewQ( "" )
AddAn(  "", "miffy_color_Evaluate();")

Q.Model="Miffy Color";

Q.QA[1].scroll = false 
Q.Fba = new Array();
Q.Pica = new Array();
Q.Fbb = new Array();
Q.Picb = new Array();
Q.Fbc = new Array();
Q.Picc = new Array();
Q.Fbd = new Array();
Q.Picd = new Array();
Q.Fbe = new Array();
Q.Pice = new Array();
Q.Quest = new Array();

Q.AantalKansen = 0

AddTip(/*IQI|Hint.Hint|HTML_1*/""/*IQI*/, "",/*IQI|Hint.can be opened|BOOLEAN_2*/true/*IQI*/,/*IQI|Hint.shown after error|BOOLEAN_2*/false/*IQI*/)

WriteQ("miffy_color_Init();")

Q.Vraag=/*IQI|Question.Question|SWF-FILE_0*/"media/p00407011q.swf"/*IQI*/
Q.Pattern=/*IQI|Question.Kleurpotloden|PATTERN_0*/"<img src=\"images/p00407011kleuren.gif\"  WIDTH=480 HEIGHT=100 >|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|AAAAAABBBBBBCCCCCCDDDDDDD|"/*IQI*/
Q.Picture=/*IQI|Question.Picture|PICTURE_0*/"<img src=\"images/p00407011.gif\" WIDTH=480 HEIGHT=315 BORDER=0>"/*IQI*/
Q.Meta=/*IQI|Item-ID.Meta Tags|INFO_4*/""/*IQI*/

Q.ID=/*IQI|Item-ID.ID|INFO_4*/"569912313693031045007002006001"/*IQI*/
Q.ItemInfo=/*IQI|Item-ID.Info|INFO_4*/"|Keywords||Level||Project|Neintje leert lezen 1906|Requirement code||Skills||Summary|[0][Sort Color][][p00407011q.swf][]|Theme||User 1||User 2||User 3|"/*IQI*/
AddFileName(/*IQI|Item-ID.Filename|ITEM_0*/"p00407011.js"/*IQI*/)
AddFollowUp(/*IQI|Question.Follow Up|JS-FILE_2*/""/*IQI*/)
AddFollowUpTrue(/*IQI|Question.Follow Up after correct answer|JS-FILE_2*/""/*IQI*/)
AddFollowUpS(/*IQI|Question.Follow Up after Stop|JS-FILE_2*/""/*IQI*/)
AddFollowUpFalse(/*IQI|Question.Follow Up after not knowing correct answer|JS-FILE_2*/""/*IQI*/)
AddFollowUp1(/*IQI|Question.Follow Up after false answer|JS-FILE_2*/""/*IQI*/)


/*IQI#array|Option(0<num<100)*/
Q.Quest[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).Question|SWF-FILE_1*/""/*IQI*/
Q.Fba[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).A Feedback|SWF-FILE_1*/""/*IQI*/
Q.Pica[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).A Picture|PICTURE_0*/""/*IQI*/
Q.Fbb[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).B Feedback|SWF-FILE_1*/""/*IQI*/
Q.Picb[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).B Picture|PICTURE_0*/""/*IQI*/
Q.Fbc[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).C Feedback|SWF-FILE_1*/""/*IQI*/
Q.Picc[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).C Picture|PICTURE_0*/""/*IQI*/
Q.Fbd[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).D Feedback|SWF-FILE_1*/""/*IQI*/
Q.Picd[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).D Picture|PICTURE_0*/""/*IQI*/
Q.Fbe[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).E Feedback|SWF-FILE_1*/""/*IQI*/
Q.Pice[/*IQI|num|IQIVAR*/0/*IQI*/]=/*IQI|Option(num).E Picture|PICTURE_0*/""/*IQI*/
/*#enddefarrayIQI*/
Q.Quest[0]=/*IQI|Option(0).Question|SWF-FILE_1*/""/*IQI*/
Q.Fba[0]=/*IQI|Option(0).A Feedback|SWF-FILE_1*/"media/p00407011gye.swf"/*IQI*/
Q.Pica[0]=/*IQI|Option(0).A Picture|PICTURE_0*/"<img src=\"images/p00407011gye.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbb[0]=/*IQI|Option(0).B Feedback|SWF-FILE_1*/"media/p00407011gbr.swf"/*IQI*/
Q.Picb[0]=/*IQI|Option(0).B Picture|PICTURE_0*/"<img src=\"images/p00407011gbr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbc[0]=/*IQI|Option(0).C Feedback|SWF-FILE_1*/"media/p00407011ggy.swf"/*IQI*/
Q.Picc[0]=/*IQI|Option(0).C Picture|PICTURE_0*/"<img src=\"images/p00407011gre.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbd[0]=/*IQI|Option(0).D Feedback|SWF-FILE_1*/"media/p00407011ggr.swf"/*IQI*/
Q.Picd[0]=/*IQI|Option(0).D Picture|PICTURE_0*/"<img src=\"images/p00407011ggr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbe[0]=/*IQI|Option(0).E Feedback|SWF-FILE_1*/"media/p00407011ggy.swf"/*IQI*/
Q.Pice[0]=/*IQI|Option(0).E Picture|PICTURE_0*/"<img src=\"images/p00407011ggr.gif\" Width=100 height=100 border=0>"/*IQI*/

Q.Quest[1]=/*IQI|Option(1).Question|SWF-FILE_1*/"media/p00407012q.swf"/*IQI*/
Q.Fba[1]=/*IQI|Option(1).A Feedback|SWF-FILE_1*/"media/p00407012gye.swf"/*IQI*/
Q.Pica[1]=/*IQI|Option(1).A Picture|PICTURE_0*/"<img src=\"images/p00407012gye.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbb[1]=/*IQI|Option(1).B Feedback|SWF-FILE_1*/"media/p00407012gbr.swf"/*IQI*/
Q.Picb[1]=/*IQI|Option(1).B Picture|PICTURE_0*/"<img src=\"images/p00407012gbr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbc[1]=/*IQI|Option(1).C Feedback|SWF-FILE_1*/"media/p00407012ggy.swf"/*IQI*/
Q.Picc[1]=/*IQI|Option(1).C Picture|PICTURE_0*/"<img src=\"images/p00407012gre.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbd[1]=/*IQI|Option(1).D Feedback|SWF-FILE_1*/"media/p00407012ggr.swf"/*IQI*/
Q.Picd[1]=/*IQI|Option(1).D Picture|PICTURE_0*/"<img src=\"images/p00407012ggr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbe[1]=/*IQI|Option(1).E Feedback|SWF-FILE_1*/"media/p00407012ggy.swf"/*IQI*/
Q.Pice[1]=/*IQI|Option(1).E Picture|PICTURE_0*/"<img src=\"images/p00407012ggr.gif\" Width=100 height=100 border=0>"/*IQI*/

Q.Quest[2]=/*IQI|Option(2).Question|SWF-FILE_1*/"media/p00407013q.swf"/*IQI*/
Q.Fba[2]=/*IQI|Option(2).A Feedback|SWF-FILE_1*/"media/p00407013gye.swf"/*IQI*/
Q.Pica[2]=/*IQI|Option(2).A Picture|PICTURE_0*/"<img src=\"images/p00407013gye.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbb[2]=/*IQI|Option(2).B Feedback|SWF-FILE_1*/"media/p00407013gbr.swf"/*IQI*/
Q.Picb[2]=/*IQI|Option(2).B Picture|PICTURE_0*/"<img src=\"images/p00407013gbr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbc[2]=/*IQI|Option(2).C Feedback|SWF-FILE_1*/"media/p00407013ggy.swf"/*IQI*/
Q.Picc[2]=/*IQI|Option(2).C Picture|PICTURE_0*/"<img src=\"images/p00407013gre.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbd[2]=/*IQI|Option(2).D Feedback|SWF-FILE_1*/"media/p00407013ggr.swf"/*IQI*/
Q.Picd[2]=/*IQI|Option(2).D Picture|PICTURE_0*/"<img src=\"images/p00407013ggr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbe[2]=/*IQI|Option(2).E Feedback|SWF-FILE_1*/"media/p00407013ggy.swf"/*IQI*/
Q.Pice[2]=/*IQI|Option(2).E Picture|PICTURE_0*/"<img src=\"images/p00407013ggr.gif\" Width=100 height=100 border=0>"/*IQI*/

Q.Quest[3]=/*IQI|Option(3).Question|SWF-FILE_1*/"media/p00407014q.swf"/*IQI*/
Q.Fba[3]=/*IQI|Option(3).A Feedback|SWF-FILE_1*/"media/p00407014gye.swf"/*IQI*/
Q.Pica[3]=/*IQI|Option(3).A Picture|PICTURE_0*/"<img src=\"images/p00407014gye.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbb[3]=/*IQI|Option(3).B Feedback|SWF-FILE_1*/"media/p00407014gbr.swf"/*IQI*/
Q.Picb[3]=/*IQI|Option(3).B Picture|PICTURE_0*/"<img src=\"images/p00407014gbr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbc[3]=/*IQI|Option(3).C Feedback|SWF-FILE_1*/"media/p00407014ggy.swf"/*IQI*/
Q.Picc[3]=/*IQI|Option(3).C Picture|PICTURE_0*/"<img src=\"images/p00407014gre.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbd[3]=/*IQI|Option(3).D Feedback|SWF-FILE_1*/"media/p00407014ggr.swf"/*IQI*/
Q.Picd[3]=/*IQI|Option(3).D Picture|PICTURE_0*/"<img src=\"images/p00407014ggr.gif\" WIDTH=480 HEIGHT=415 BORDER=0>"/*IQI*/
Q.Fbe[3]=/*IQI|Option(3).E Feedback|SWF-FILE_1*/"media/p00407014ggy.swf"/*IQI*/
Q.Pice[3]=/*IQI|Option(3).E Picture|PICTURE_0*/"<img src=\"images/p00407014ggr.gif\" Width=100 height=100 border=0>"/*IQI*/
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
	if(e.x<Q.img_width)
	{
		Q.QA[1].LA[1].moveTo( e.x-10, e.y-10 )
		EndThink();
		miffy_color_Calculate(e.x,e.y);
	}
}




