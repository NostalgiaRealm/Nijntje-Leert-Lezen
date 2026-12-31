//  Reinder Nijhoff	11:42 18-6-01
//
/*IQI|Item-ID.Model|INFO_2*//*Miffy Sort objects Puzzle | 01.00.05*//*IQI*/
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
/*IQI|Item-Info.Summary|TEXT_2*//*[0][Miffy Sort objects Puzzle][][p00408023q.swf][]*//*IQI*/


DynAPI.include('core.ext.model.miffypuzzle.js')

NewQ( "" )
AddAn(  "", "miffyPuzzle_Evaluate();")

Q.QA[1].scroll = false 
Q.targeta=new Array()
Q.sourcea=new Array()
Q.AantalKansen = 0
Q.punten=2

AddTip(/*IQI|Hint.Hint|HTML_1*/""/*IQI*/, "",/*IQI|Hint.can be opened|BOOLEAN_2*/true/*IQI*/,/*IQI|Hint.shown after error|BOOLEAN_2*/false/*IQI*/)

WriteQ("miffyPuzzle_Init();")

Q.Vraag =/*IQI|Question.Question|SWF-FILE_0*/"media/p00408023q.swf"/*IQI*/
Q.bgPicture=/*IQI|Question.Background Picture|PICTURE_1*/"<img src=\"images/p00408023b.gif\" WIDTH=200 HEIGHT=200 >"/*IQI*/
Q.Picture=/*IQI|Question.Picture|PICTURE_0*/"<img src=\"images/p00408023p.gif\" WIDTH=200 HEIGHT=200 >"/*IQI*/
Q.exPicture=/*IQI|Question.Example Picture|PICTURE_1*/"<img src=\"images/p00408023.gif\" WIDTH=200 HEIGHT=200 BORDER=0>"/*IQI*/
Q.finPicture=/*IQI|Question.Final Picture|PICTURE_1*/"<img src=\"images/p00408023f.gif\" WIDTH=200 HEIGHT=200 >"/*IQI*/
Q.finalfb =/*IQI|Question.Final Feedback|SWF-FILE_1*/"media/p00408023e.swf"/*IQI*/
Q.wrongfb1 =/*IQI|Question.False1 Feedback|SWF-FILE_1*/"media/p00408023w1.swf"/*IQI*/
Q.fbic =/*IQI|Question.Feedback if Correct|SWF-FILE_1*/"media/p00408023g.swf"/*IQI*/
Q.wrongfb2 =/*IQI|Question.False2 Feedback|SWF-FILE_1*/"media/p00408023w2.swf"/*IQI*/
Q.wrongfb3 =/*IQI|Question.False3 Feedback|SWF-FILE_1*/"media/p00408023w3.swf"/*IQI*/

Q.Xres=/*IQI|Question.Columns|INTEGER_0*/2/*IQI*/;
Q.Yres=/*IQI|Question.Rows|INTEGER_0*/2/*IQI*/;
Q.Pos=/*IQI|Question.Position|LIST_1*/"left"/*IQI*/;
Q.Meta=/*IQI|Item-ID.Meta Tags|INFO_4*/""/*IQI*/

Q.ID=/*IQI|Item-ID.ID|INFO_4*/"00990000000000000000000000000000000"/*IQI*/
Q.ItemInfo=/*IQI|Item-ID.Info|INFO_4*/"|Keywords||Level||Project|Neintje leert lezen 1906|Requirement code||Skills||Summary|[0][Miffy Sort objects Puzzle][][p00408023q.swf][]|Theme||User 1||User 2||User 3|"/*IQI*/
AddFileName(/*IQI|Item-ID.Filename|ITEM_0*/"p00408023.js"/*IQI*/)
AddFollowUp(/*IQI|Question.Follow Up|JS-FILE_2*/""/*IQI*/)
AddFollowUpTrue(/*IQI|Question.Follow Up after correct answer|JS-FILE_2*/""/*IQI*/)
AddFollowUpS(/*IQI|Question.Follow Up after Stop|JS-FILE_2*/""/*IQI*/)
AddFollowUpFalse(/*IQI|Question.Follow Up after not knowing correct answer|JS-FILE_2*/""/*IQI*/)
AddFollowUp1(/*IQI|Question.Follow Up after false answer|JS-FILE_2*/""/*IQI*/)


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







