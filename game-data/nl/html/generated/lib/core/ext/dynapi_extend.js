var Q_dynB=null;
var DynID=0;
var dragZindex=100;

DynLayer.prototype.IQIsetHTML = function(arg, fb) {
	var fb=fb||false;

	arg=(""+arg).replace(/#@#034;/gi,'"');	
	arg=(""+arg).replace(/#@#039;/gi,"'");	
	arg=(""+arg).replace(/\<img/gi, "<img GALLERYIMG=no ");
	arg=(""+arg).replace(/<NAME/g, this.dynid); 

	if(Q.Variables||false) for(var key in Q.Variables) arg=arg.replace("#"+key+"#", Q.Variables[key]);

	if(!fb) this.setHTML(Q_Style+arg+"</font>");
	else if(fb==2) this.setHTML(Q_LayerStyle+arg+"</font>");
	else this.setHTML(Q_FbStyle+arg+"</font>");
};

function IQIDynLayer()
{
	var a=arguments;
	var layer = new DynLayer(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8]);
	layer.point=a[9]||null;
	layer.bord=a[10]||Q_dynB;
	layer.filter=null;
	layer.dynid=DynID++;

	return layer;
}

if (is.def) {
	DynLayer.prototype.getOuterHTML=function(inflow) {
		var s='<div id="'+this.id+'" style="';
		if (this.visible==false) s+=' visibility:hidden;';
		if (!inflow && this.x!=null) s+=' left:'+this.x+'px;';
		if (!inflow && this.y!=null) s+=' top:'+this.y+'px;';
		if (this.w!=null) s+=' width:'+this.w+'px;';
		if (this.h!=null) s+=' height:'+this.h+'px;';
		if (this.clip) s+=' clip:rect('+this.clip[0]+'px '+this.clip[1]+'px '+this.clip[2]+'px '+this.clip[3]+'px);';
		else if (this.w!=null && this.h!=null) s+=' clip:rect(0px '+this.w+'px '+this.h+'px 0px);';
		if (this.z!=null) s+=' z-index='+this.z+';';
		if (this.bgImage!=null)	s+=' background-image:url('+this.bgImage+');';
		if (this.bgColor!=null)	s+=' background-color:'+this.bgColor+';';
		if (is.ie55 && this.bgImage==null && this.html==null) s+=' background-image:url('+DynAPI.librarypath+'dynapi/images/common/transparent.gif);';
		if(!inflow) s+=' position:absolute;'; else s+=' position:relative;';

//<- EIGEN TOEVOEGING
//<- pointer en border zelf toegevoegd..
		if (this.point!=null) s+=' cursor:'+this.point+';';
		if (this.bord!=null) s+=' border:1px solid '+this.bord+';';
		if(this.filter!=null) s+=" filter:"+Q_Filter+";";
// tot hier
		s+=' overflow:hidden">';

		if (this.html!=null) s+=this.html;
		for (var i=0; i<this.children.length; i++) s+=this.children[i].getOuterHTML();
		s+='</div>';
		return s;

	};
} else if (is.ns4) {
	DynLayer.prototype.getOuterHTML=function(inflow) {
		var s='\n'
		if(inflow) {
			// These should not be recreated on resize
			this.wasBuiltInline = true

			s+= '<ilayer id="'+this.id+'C"' 
			if (this.w!=null) s+=' width='+this.w+'';
			if (this.h!=null) s+=' height='+this.h+'';
			s+= '">'
		}
	
		s+='<layer id="'+this.id+'"';
		if (this.visible==false) s+=' visibility="hide"';
		if (!inflow && this.x!=null) s+=' left='+this.x;
		if (!inflow && this.y!=null) s+=' top='+this.y;
		if (this.w!=null) s+=' width='+this.w;
		if (this.h!=null) s+=' height='+this.h;
		if (this.clip) s+=' clip="'+this.clip[3]+','+this.clip[0]+','+this.clip[1]+','+this.clip[2]+'"';
		else if (this.w!=null && this.h!=null) s+=' clip="0,0,'+this.w+','+this.h+'"';
		if (this.z!=null) s+=' zIndex='+this.z;
		if (this.bgImage!=null)	s+=' background="'+this.bgImage+'"';
		if (this.bgColor!=null)	s+=' bgcolor="'+this.bgColor+'"';


//<- EIGEN TOEVOEGING
//<- pointer en border zelf toegevoegd..
		if (this.point!=null) s+=' cursor='+this.point;
		if (this.bord!=null) s+=' border=1px solid '+this.bord;
// tot hier

		s+='>';
		if (this.html!=null) s+=this.html;
		for (var i=0; i<this.children.length; i++) s+=this.children[i].getOuterHTML();
		s+='</layer>';
		
		if(inflow) s+="</ilayer>\n"
		return s;
	};
};

DragEvent.lyrListener.onmousedown=function(e) {
	//fix to allow forms in draggable layers to select text.
	if (is.def&&e.orig) {
		var tn = is.ie? e.orig.srcElement.tagName : e.orig.target.tagName;
		if (tn=="INPUT" || tn=="TEXTAREA") return;
	}

	e.cancelBrowserEvent();
	if (DragEvent.dragevent.src) return;

	var lyr=e.getSource();
	if (is.ie) lyr.doc.body.onselectstart = function() { return false; }

	// Initialize dragEvent object
	var de=DragEvent.dragevent;
	de.type="dragstart"
	de.src=lyr

	// Set properties
	de.isDragging=false;
	de.x=e.getPageX()-e.getSource().getPageX();
	de.y=e.getPageY()-e.getSource().getPageY();
	de.pageX=e.getPageX();
	de.pageY=e.getPageY();
	de.parentPageX=lyr.parent.getPageX();
	de.parentPageY=lyr.parent.getPageY();

//<- EIGEN TOEVOEGING
	if (!de.isDragging && lyr.getZIndex()!=dragZindex)
	{
		dragZindex++;
		lyr.setZIndex(dragZindex);
	}
	EndThink();

};
