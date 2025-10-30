gdjs.Cutscene_32part3Code = {};
gdjs.Cutscene_32part3Code.localVariables = [];
gdjs.Cutscene_32part3Code.idToCallbackMap = new Map();
gdjs.Cutscene_32part3Code.GDNewVideoObjects1= [];
gdjs.Cutscene_32part3Code.GDNewVideoObjects2= [];
gdjs.Cutscene_32part3Code.GDNewPanelSprite4Objects1= [];
gdjs.Cutscene_32part3Code.GDNewPanelSprite4Objects2= [];
gdjs.Cutscene_32part3Code.GDchaoObjects1= [];
gdjs.Cutscene_32part3Code.GDchaoObjects2= [];
gdjs.Cutscene_32part3Code.GDNewSprite15Objects1= [];
gdjs.Cutscene_32part3Code.GDNewSprite15Objects2= [];
gdjs.Cutscene_32part3Code.GDNewSprite22Objects1= [];
gdjs.Cutscene_32part3Code.GDNewSprite22Objects2= [];
gdjs.Cutscene_32part3Code.GDNewSprite21Objects1= [];
gdjs.Cutscene_32part3Code.GDNewSprite21Objects2= [];
gdjs.Cutscene_32part3Code.GDpersonagemObjects1= [];
gdjs.Cutscene_32part3Code.GDpersonagemObjects2= [];
gdjs.Cutscene_32part3Code.GDNewBitmapTextObjects1= [];
gdjs.Cutscene_32part3Code.GDNewBitmapTextObjects2= [];
gdjs.Cutscene_32part3Code.GDNewBitmapText2Objects1= [];
gdjs.Cutscene_32part3Code.GDNewBitmapText2Objects2= [];


gdjs.Cutscene_32part3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "z");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs.Cutscene_32part3Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs.Cutscene_32part3Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs.Cutscene_32part3Code.GDNewVideoObjects1[i].play();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs.Cutscene_32part3Code.GDNewVideoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cutscene_32part3Code.GDNewVideoObjects1.length;i<l;++i) {
    if ( gdjs.Cutscene_32part3Code.GDNewVideoObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Cutscene_32part3Code.GDNewVideoObjects1[k] = gdjs.Cutscene_32part3Code.GDNewVideoObjects1[i];
        ++k;
    }
}
gdjs.Cutscene_32part3Code.GDNewVideoObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "parte 4 aretha", false);
}
}

}


};

gdjs.Cutscene_32part3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cutscene_32part3Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewPanelSprite4Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewPanelSprite4Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDchaoObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDchaoObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite15Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite15Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite22Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite22Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite21Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite21Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDpersonagemObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDpersonagemObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapTextObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapTextObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapText2Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapText2Objects2.length = 0;

gdjs.Cutscene_32part3Code.eventsList0(runtimeScene);
gdjs.Cutscene_32part3Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewPanelSprite4Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewPanelSprite4Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDchaoObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDchaoObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite15Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite15Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite22Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite22Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite21Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewSprite21Objects2.length = 0;
gdjs.Cutscene_32part3Code.GDpersonagemObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDpersonagemObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapTextObjects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapTextObjects2.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapText2Objects1.length = 0;
gdjs.Cutscene_32part3Code.GDNewBitmapText2Objects2.length = 0;


return;

}

gdjs['Cutscene_32part3Code'] = gdjs.Cutscene_32part3Code;
