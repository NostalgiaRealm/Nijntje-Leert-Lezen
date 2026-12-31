//    Reinder Nijhoff
//
//    13:55 10-12-01

DynAPI.include('core.ext.popup.sound.js')


function ecdl_Init()
{
    Q.extraorig="";
    Q.RegScore = false;
    Q.mopicID="mopiccontainer";
    
    if(Q.FirstTime)
    {
        if((Q.Pics[0]||"")!="") Q.Present=Q.Pics[0];
        Q.onlpop=Q.onlpop||false;
        ChQ(Q.Present , 1);
        ChAn(Q.Vraag, 1)
        Q.QA[1].AL("", false, 200, 16);
        Q.QA[1].LA[1].setBgColor(Q_PresC);
        Q.QA[1].LA[1].setVisible(false);
        Q.QA[1].LA[1].setZIndex(100);

        Q.QA[1].AL("", false, 100, 100, 0,0);
        Q.PicLayer=Q.QA[1].AantalLayers;

        Q.QA[1].AL("", false, 100, 400, 0, 0);
        Q.TextLayer=Q.QA[1].AantalLayers;
        Q.QA[1].LA[ Q.TextLayer ].setSize(Q_MW-Q.Textleft, 400);
        Q.QA[1].AL("", false, 100, 100, 0,0, '');
        var obj=Q.QA[1].LA[ Q.QA[1].AantalLayers ];

        var myclick=new EventListener(obj)
        myclick.onmousedown=function(e) {
            ecdl_show_feedback_false();
        }
           obj.addEventListener(myclick)
        obj.setSize(Q.QA[1].textdiv.getContentWidth(), Q.QA[1].textdiv.getContentHeight());
        obj.moveTo(0,0);
        obj.setBgImage("lib/images/spacer.gif");

        Q.QA[1].AL("", false, 100, 100, 0,0, '');
        Q.StepLayer=Q.QA[1].AantalLayers;
        var obj=Q.QA[1].LA[ Q.StepLayer ];

        var myclick=new EventListener(obj)

        if(Q.PopMouse)
        {
            myclick.onmouseover=function(e) {
                ecdl_Show_Step(Q.CurrentStep+1);
            }
        }
        else
        {
            myclick.onmousedown=function(e) {
                if(Q_Tip_Hide.getVisible() && Q.onlpop)
                {
                    Q_Tip_Hide_Hide();
                }
                else
                {
                    ecdl_Show_Step(Q.CurrentStep+1);
                }
            }
           }
           myclick.onmousemove=function(e) {
               var obj=e.getTarget();
               if(obj.disc)
               {
                   Q.QA[1].LA[1].IQIsetHTML(obj.disc);
                   ecdl_Move_label(e.x+obj.getX(), e.y+obj.getY());
                   Q.QA[1].LA[1].setVisible(true);
               }
           }
           myclick.onmouseout=function(e) {
               Q.QA[1].LA[1].setVisible(false);
           }
           obj.addEventListener(myclick)

        Q.textwidth=Q.QA[1].textdiv.getContentWidth();
        Q.textheight=Q.QA[1].textdiv.getContentHeight();
    }

    ChQ(Q.Present , 1);

    var obj=Q.QA[1].LA[ Q.PicLayer ];
    obj.setSize(Q.QA[1].textdiv.getContentWidth(), Q.QA[1].textdiv.getContentHeight());
    obj.moveTo(0,0);
    obj.IQIsetHTML("");
    obj.setVisible(true);
    ecdl_Show_Step(0);
}


function ecdl_Show_Step(num)
{
    Q.CurrentStep=num;
    var havepopup=true;
    Q_Tip_Hide_Hide();

    HdFb(0);
    HdFb(1);

    //IQI_alert(num);

    if(num<0) num=0;

    if(num<Q.Pop.length) // het is een bestaande step...
    {
        var tmpar=Q.Op[num].split('#X#');
        var x=IQI_parseInt(tmpar[0])
        var y=IQI_parseInt(tmpar[1])
        var w=IQI_parseInt(tmpar[2])-x
        var h=IQI_parseInt(tmpar[3])-y

        var obj=Q.QA[1].LA[ Q.StepLayer ];
        obj.setSize(w, h);
        obj.moveTo(x,y);
        obj.setBgImage("lib/images/spacer.gif");
        obj.popup=Q.Pop[num]+1;
        obj.disc=Q.Disc[num];

        var sound=Q.Wav[num];
        var feedback=Q.Fb[num];
        var picture=Q.Pics[num];

        // nieuw
        feedback=mouseover_image_replace(feedback);

        obj.popbg=Q.Popbg[num]||false;
        obj.popbr=Q.Popbr[num]||false;
        obj.popcl=Q.Popcl[num]||"none";

        if(Q.Pop[num]>Q.Popup.length || Q.Pop[num]<0) havepopup=false;

        var einde=false;
    }
    else // einde
    {
        var obj=Q.QA[1].LA[ Q.StepLayer ];
        obj.setSize(0, 0);
        obj.moveTo(0,0);

        obj.popup=Q.FinalPop+1;
        obj.popbg=Q.FinalPopbg||false;
        obj.popbr=Q.FinalPopbr||false;
        obj.popcl=Q.FinalPopcl||"none";

        var sound=Q.FinalWav;
        var feedback=Q.FinalFb;
        var picture=Q.FinalPics;

        feedback=mouseover_image_replace(feedback);

        if(Q.FinalPop>Q.Popup.length || Q.FinalPop<0) havepopup=false;
        var einde=true;
    }
    // als er een popup is dan moet die zichtbaar worden...
    if(havepopup)
    {
        Q_TIPSOBER=true;
        Q_Tip.bgcolor=obj.popbg;
        Q_Tip.border=obj.popbr;
        Q_Tip.closecross=obj.popcl;

        SwPopup(obj.popup);
    }
    
    var extra="";
    if(num==0 && Q.Vraag!="") extra=Q.Vraag+"<br>";

    if(Q.ShowSteps){ 
        Q.QA[1].toolbar.reset(); ecdl_show_steps();      
        ToolbarPopup("QUESTION", "BUTTON", Q.QA[1].toolbar)
        Q.QA[1].toolbar.show(); 
    }

    Q.extraorig=extra+feedback;
    if(!einde)
    {
        if((Q.Textpos||"")!="right")
        {
            Q.ChAn(extra+feedback);
        }
        else
        {
            var obj=Q.QA[1].LA[ Q.TextLayer ];
            obj.moveTo(Q.Textleft,0);
            obj.IQIsetHTML(extra+feedback);
            obj.setBgImage('');
		obj.setBgColor('');
            obj.setVisible(true);
/*********************** z-index van vraag aangepast bij Q.Textpos==right  tbv mouseoverImage****************/
		obj.setZIndex(50002);
        }
    }
    else
    {
        if((Q.Textpos||"")!="right")
        {
            Q.ChAn(extra);
            SwFbToF(true, feedback, "", "", "", "");
        }
        else
        {
            Q.extraorig=extra;
            ecdl_show_feedback(true, (extra+feedback)||Q_Right);
        }
    }
    // achtergrondplaatje question...
    if(picture!="")
    {        
        var obj=Q.QA[1].LA[ Q.PicLayer ];
        obj.setSize(Q.QA[1].textdiv.getContentWidth(), Q.QA[1].textdiv.getContentHeight());
        obj.moveTo(0,0);
        obj.IQIsetHTML(picture);
        obj.setVisible(true);
        Q.QA[1].textdiv.IQIsetHTML("");
    }

    if(sound!="")  SwWav(sound);
}

function ecdl_show_steps()
{
    for(var tl=0; tl<=Q.Pop.length; tl++)
    {
        var str="ecdl_Show_Step("+tl+");"
        if(Q.CurrentStep>=Q.Pop.length) str="";
        if(Q.CurrentStep<tl) str="";
        if(tl==Q.CurrentStep) Q.QA[1].toolbar.addicon("lib/images/icons/spa_"+(tl+1)+".gif", str, tl+1, "", true);
	  if(tl>Q.CurrentStep) Q.QA[1].toolbar.addicon("lib/images/icons/down_spa_"+(tl+1)+".gif", str, tl+1, "", true);
        else Q.QA[1].toolbar.addicon("lib/images/icons/spa_"+(tl+1)+".gif", str, tl+1 );
    }
    return "";
}

function ecdl_Move_label(x, y)
{
    var xdest=x+12;
    var ydest=y+12;
    if(xdest>Q.textwidth-200) xdest=Q.textwidth-200;
    if(ydest>Q.textheight-16) ydest=Q.textheight-16;
    Q.QA[1].LA[1].moveTo(xdest, ydest);
}

function ecdl_Evaluate()
{
    ecdl_Show_Step(Q.CurrentStep);
}

function ecdl_show_feedback(cor, str)
{
    if((Q.Textpos||"")!="right")
    {
        SwFbToF(cor, str, "", "", "", "");
    }
    else
    {
        var obj=Q.QA[1].LA[ Q.TextLayer ];
        obj.moveTo(Q.Textleft,0);
	  obj.setBgColor(Q_C3);
//        if(Q.extraorig=="") Q.extraorig=obj.getHTML();
        obj.IQIsetHTML("<table border=0 cellspacing=4><tr valign=top><td valign=top class=IQI>"+Q.extraorig+"<br><br><br>"+str+"</td></tr></table>");
        if(cor) obj.setBgImage(Q_ImgCor||'lib/images/themes/'+Q_Theme+'/correct.gif');
        else obj.setBgImage(Q_ImgInCor||'lib/images/themes/'+Q_Theme+'/incorrect.gif');
        obj.setVisible(true);

        // en nu de knoppen goed zetten!

        if(cor)
        {
            okfnc = "Q_Q["+Q_ID+"].HdQ();"
        }
        else
        {
            okfnc = "ecdl_set_knoppen_terug();"
        }
        Bstr = "<div align='right'><!--Q_IMGBUTTON--><a href=\"javascript:"+okfnc+"\" "+Q_Status+">"+B_Ok+"</a></div>"
        Q.AA[1].buttondiv.IQIsetHTML(Bstr);
    }
}

function ecdl_set_knoppen_terug()
{
    var obj=Q.QA[1].LA[ Q.TextLayer ];
    obj.IQIsetHTML(Q.extraorig);
//    Q.extraorig="";
    Q.AA[1].buttondiv.IQIsetHTML(Q.AA[1].Bstr);
}

function ecdl_show_feedback_false()
{
    if(Q.CurrentStep<Q.Pop.length)
    {
        if((Q.Textpos||"")!="right")
        {
            var str=Q.FbF[Q.CurrentStep]||Q_Wrong;
            if(Q.ShowFbF) SwFbToF(false, mouseover_image_replace(str,true), "", "", "");
        }
        else
        {
            var str=Q.FbF[Q.CurrentStep]||Q_Wrong;
            ecdl_show_feedback(false, mouseover_image_replace(str,true))
        }
    }    
}

function mouseover_image_replace(arg,is_fb)
{
    // let op! de replace-functie hieronder werkt nu alleen met %% als indicator!
    var indicator = "%%";
    while(arg.indexOf(indicator)>=0)
    {
        tl1=arg.indexOf(indicator);
        tl2=arg.indexOf(indicator, tl1+2);
        if(tl1>=0 && tl2>=0)
        {
            arg=mouseover_image_replace_var(arg, arg.substr(tl1+2, tl2-tl1-2), indicator, is_fb);
        }
        else return arg;
    }
    return arg;
}

function mouseover_image_replace_var(str, val, indicator, is_fb)
{
    str = str.replace(/\//g, "__SLASH__");
    str = str.replace(/\|/g, "__POLE__");
    var tf=true;
    var separator = "|";
    eval('var bekend=typeof("'+val.toLowerCase()+'")')
    if(bekend=="undefined") tf=false;
    var st="";
    
    if(tf)
    {
        args = val.split(separator);
        var tmpstr = "";
        var isernogniet = (document.getElementById(Q.mopicID)||null)==null;
        if(!is_fb || isernogniet)    // is er al een containerdiv?
        {
            var rnd=Math.round(Math.random()*1000);
            Q.mopicID="mopic"+rnd;
		if((Q.Textpos||"")=="right") var torb = "bottom";
		else				   var torb = "top";
            tmpstr += "<span id='"+Q.mopicID+"' style='position:absolute;" + torb + ":0;right:0;height:32;visibility:hidden;'></span>";
        }
        tmpstr += "<span class='mouseoverImgLink' onMouseover=addImg('";
        tmpstr += args[1];
        tmpstr += "') onMouseout=delImg()>";
        tmpstr += args[0];
        tmpstr += "</span>";
        
        val = val.replace(/\//g, "__SLASH__");
        val = val.replace(/\|/g, "__POLE__");

        //var restr = "\\"+indicator + val + "\\" + indicator;
        var restr = "\\%\\%" + val + "\\%\\%";
        re = new RegExp(restr , "g");
        var evalstr = "var newstr=str.replace(re, \"__MOUSEOVERPIC__\");";
        eval(evalstr);
        str=newstr.replace(/__MOUSEOVERPIC__/g, tmpstr);
        str = str.replace(/__SLASH__/g, "/");
        str = str.replace(/__POLE__/g, "|");
    }
    else
    {
        //eval("var st=str.replace(/"+indicator+val+indicator+"/g,val );");
    }
    if(str.indexOf("<br>")==-1) str+="<br><br>";
    return str;
}

function addImg(pic)
{
    document.getElementById(Q.mopicID).innerHTML  = "<img src='" + pic + "'>";
    document.getElementById(Q.mopicID).style.visibility = "visible";
}

function delImg()
{
    document.getElementById(Q.mopicID).style.visibility="hidden";
}

