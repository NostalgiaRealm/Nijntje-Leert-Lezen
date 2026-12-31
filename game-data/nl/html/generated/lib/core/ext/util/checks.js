function checks()
{
	if(Q_Debug) IQI_alert('start controle');

for(var tl=1; tl<Q_Q.length; tl++)
{
	Q=Q_Q[tl];
	var cor=true;

	Q.CD=String("@@"+Q.ID.charAt(2)+Q.ID.charAt(3)+Q.ID.charAt(4)+Q.ID.charAt(5)+Q.ID.charAt(6)+Q.ID.charAt(7)+"#"+Q.Vraag.toLowerCase())

	ee=IQI_parseInt(Q.ID.charAt(8));
	t=10*IQI_parseInt(Q.ID.charAt(9+ee))+IQI_parseInt(Q.ID.charAt(10+ee));
	if(t==0 || IQI_parseInt(Q.CD.charAt(t+1))==1) {} else cor+=' ->1 pos('+t+')='+Q.CD.charAt(t+1);

	ee=IQI_parseInt(Q.ID.charAt(8));
	t=10*IQI_parseInt(Q.ID.charAt(12+ee))+IQI_parseInt(Q.ID.charAt(13+ee));
	if(t==0 || IQI_parseInt(Q.CD.charAt(t+1))==2) {} else cor+=' ->2 pos('+t+')='+Q.CD.charAt(t+1);

	ee=IQI_parseInt(Q.ID.charAt(8));
	t=10*IQI_parseInt(Q.ID.charAt(18+ee))+IQI_parseInt(Q.ID.charAt(19+ee));
	if(t==0 || Q.CD.charAt(t+1)=='t') {} else cor+=' ->t pos('+t+')='+Q.CD.charAt(t+1);

	ee=IQI_parseInt(Q.ID.charAt(8));
	t=10*IQI_parseInt(Q.ID.charAt(15+ee))+IQI_parseInt(Q.ID.charAt(16+ee));
	if(t==0||Q.CD.charAt(t+1)=='e'){} else cor+=' ->e pos('+t+')='+Q.CD.charAt(t+1);

	if(Q_Debug)
	{
		if(cor!=true) IQI_alert('Wrong ID '+Q.FileName+', problem with: '+cor);
		if(!dasf()) IQI_alert('ITEM expired: '+Q.FileName);
	}
}

}

Q_InitF+="checks();";

DynAPI.console={
	enabled : true,
	
	open : function() {
		if (!DynAPI.console.enabled) return;
		DynAPI.console.consolewin=window.open('','DynAPIConsoleWindow','resizable=1,scrollbars=1');
		DynAPI.console.consolewin.document.open('text/plain');
	},	
	write : function(msg) {
		if (!DynAPI.console.enabled) return;
		if (!DynAPI.console.consolewin || DynAPI.console.consolewin.closed) DynAPI.console.open();
		DynAPI.console.consolewin.document.writeln(msg);
		if (is.ie) DynAPI.console.consolewin.scrollTo(0, DynAPI.console.consolewin.document.body.scrollHeight);
	},	
	close : function() {
		if (DynAPI.console.consolewin) DynAPI.console.consolewin.close();
	},
	enable : function() {
		DynAPI.console.enabled=true;
	},
	disable : function() {
		DynAPI.console.enabled=false;
	},
	clear : function() {
		if (!DynAPI.console.consolewin || DynAPI.console.consolewin.closed) DynAPI.console.open();
		DynAPI.console.consolewin.document.open('text/plain');
	},
	dumpProperties : function(obj,hidemethods) {
		DynAPI.console.write('\nObject Properties\n-----------------')
		var s=[];
		for (var i in obj) {
			var l=s.length;
			if (typeof obj[i]=='function') {
				if (!hidemethods) s[l]=i+' = [method]';
				else continue;
			}
			else if (typeof obj[i]=='object') s[l]=i+' = '+obj[i];
			else s[l]=i+' ('+(typeof obj[i])+')'+' = '+obj[i];
		};
		s.sort();
		DynAPI.console.write(s.join('\n'));
	}
};

DynLayer.prototype.debug = function() {
	var str ="";
	str += "DynLayer: "+this.id+"\n";
	str += "-----------------------\n";
	str += "     Size: "+this.getWidth()+"x"+this.getHeight()+"\n";
	str += " Position: "+this.getX()+","+this.getY()+"\n";
	str += "  BgImage: "+this.getBgImage()+"\n";
	str += "  BgColor: "+this.getBgColor()+"\n";
	str += "  Content: "+this.getHTML()+"\n";
	str += "   zIndex: "+this.getZIndex()+"\n";
	str += "  Visible: "+this.getVisible()+"\n";
	str += "----- Number of Children: "+this.children.length+"\n";
	return str;
}
DynObject.prototype.tree = function(space) {
	var ret ='';
	space = space||".";
	ret += space +" "+this.getDef()+"\n"
	for(i in this.children)
		ret += this.children[i].tree(space+" . ."); // JM: With simple spaces NS6 does not indent (pfff !!!)
	return ret;
}
DynAPIObject.prototype.getDef=function(){return "DynAPI"}
DynDocument.prototype.getDef=function(){return "DynDocument ( "+this.id+" )"}
DynLayer.prototype.getDef=function(){return this.id+'\n'+this.debug()}

function IQI_alert(tekst, always)
{
	var always=always||false;
	
	if(Q_Debug)
	{
		DynAPI.console.write("\n-------------\n"+tekst+"\n-------------\n");
	}
	else if(always) alert(tekst);
}