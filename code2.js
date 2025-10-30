gdjs.parte_322Code = {};
gdjs.parte_322Code.localVariables = [];
gdjs.parte_322Code.idToCallbackMap = new Map();
gdjs.parte_322Code.GDNewSprite4Objects1= [];
gdjs.parte_322Code.GDNewSprite4Objects2= [];
gdjs.parte_322Code.GDNewSpriteObjects1= [];
gdjs.parte_322Code.GDNewSpriteObjects2= [];
gdjs.parte_322Code.GDNewSprite2Objects1= [];
gdjs.parte_322Code.GDNewSprite2Objects2= [];
gdjs.parte_322Code.GDNewSprite3Objects1= [];
gdjs.parte_322Code.GDNewSprite3Objects2= [];
gdjs.parte_322Code.GDNewSprite5Objects1= [];
gdjs.parte_322Code.GDNewSprite5Objects2= [];
gdjs.parte_322Code.GDNewSprite6Objects1= [];
gdjs.parte_322Code.GDNewSprite6Objects2= [];
gdjs.parte_322Code.GDNewSprite7Objects1= [];
gdjs.parte_322Code.GDNewSprite7Objects2= [];
gdjs.parte_322Code.GDNewSprite8Objects1= [];
gdjs.parte_322Code.GDNewSprite8Objects2= [];
gdjs.parte_322Code.GDNewSprite9Objects1= [];
gdjs.parte_322Code.GDNewSprite9Objects2= [];
gdjs.parte_322Code.GDNewSprite10Objects1= [];
gdjs.parte_322Code.GDNewSprite10Objects2= [];
gdjs.parte_322Code.GDNewSprite11Objects1= [];
gdjs.parte_322Code.GDNewSprite11Objects2= [];
gdjs.parte_322Code.GDNewSprite12Objects1= [];
gdjs.parte_322Code.GDNewSprite12Objects2= [];
gdjs.parte_322Code.GDNewSprite13Objects1= [];
gdjs.parte_322Code.GDNewSprite13Objects2= [];
gdjs.parte_322Code.GDNewSprite14Objects1= [];
gdjs.parte_322Code.GDNewSprite14Objects2= [];
gdjs.parte_322Code.GDNewSprite16Objects1= [];
gdjs.parte_322Code.GDNewSprite16Objects2= [];
gdjs.parte_322Code.GDNewSprite17Objects1= [];
gdjs.parte_322Code.GDNewSprite17Objects2= [];
gdjs.parte_322Code.GDESPINHOSObjects1= [];
gdjs.parte_322Code.GDESPINHOSObjects2= [];
gdjs.parte_322Code.GDNewSprite18Objects1= [];
gdjs.parte_322Code.GDNewSprite18Objects2= [];
gdjs.parte_322Code.GDMOEDINHAObjects1= [];
gdjs.parte_322Code.GDMOEDINHAObjects2= [];
gdjs.parte_322Code.GDNewSprite19Objects1= [];
gdjs.parte_322Code.GDNewSprite19Objects2= [];
gdjs.parte_322Code.GDNewSprite20Objects1= [];
gdjs.parte_322Code.GDNewSprite20Objects2= [];
gdjs.parte_322Code.GDNewSprite23Objects1= [];
gdjs.parte_322Code.GDNewSprite23Objects2= [];
gdjs.parte_322Code.GDmoedastextObjects1= [];
gdjs.parte_322Code.GDmoedastextObjects2= [];
gdjs.parte_322Code.GDNewTextObjects1= [];
gdjs.parte_322Code.GDNewTextObjects2= [];
gdjs.parte_322Code.GDNewPanelSprite4Objects1= [];
gdjs.parte_322Code.GDNewPanelSprite4Objects2= [];
gdjs.parte_322Code.GDchaoObjects1= [];
gdjs.parte_322Code.GDchaoObjects2= [];
gdjs.parte_322Code.GDNewSprite15Objects1= [];
gdjs.parte_322Code.GDNewSprite15Objects2= [];
gdjs.parte_322Code.GDNewSprite22Objects1= [];
gdjs.parte_322Code.GDNewSprite22Objects2= [];
gdjs.parte_322Code.GDNewSprite21Objects1= [];
gdjs.parte_322Code.GDNewSprite21Objects2= [];
gdjs.parte_322Code.GDpersonagemObjects1= [];
gdjs.parte_322Code.GDpersonagemObjects2= [];
gdjs.parte_322Code.GDNewBitmapTextObjects1= [];
gdjs.parte_322Code.GDNewBitmapTextObjects2= [];
gdjs.parte_322Code.GDNewBitmapText2Objects1= [];
gdjs.parte_322Code.GDNewBitmapText2Objects2= [];


gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.parte_322Code.GDpersonagemObjects1});
gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDMOEDINHAObjects1Objects = Hashtable.newFrom({"MOEDINHA": gdjs.parte_322Code.GDMOEDINHAObjects1});
gdjs.parte_322Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MOEDINHA"), gdjs.parte_322Code.GDMOEDINHAObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.parte_322Code.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDpersonagemObjects1Objects, gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDMOEDINHAObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.parte_322Code.GDMOEDINHAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("moedastext"), gdjs.parte_322Code.GDmoedastextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.parte_322Code.GDMOEDINHAObjects1.length ;i < len;++i) {
    gdjs.parte_322Code.GDMOEDINHAObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.parte_322Code.GDmoedastextObjects1.length ;i < len;++i) {
    gdjs.parte_322Code.GDmoedastextObjects1[i].getBehavior("Text").setText("moedas: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


};gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.parte_322Code.GDpersonagemObjects1});
gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDESPINHOSObjects1Objects = Hashtable.newFrom({"ESPINHOS": gdjs.parte_322Code.GDESPINHOSObjects1});
gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.parte_322Code.GDpersonagemObjects1});
gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDNewSprite20Objects1Objects = Hashtable.newFrom({"NewSprite20": gdjs.parte_322Code.GDNewSprite20Objects1});
gdjs.parte_322Code.asyncCallback15408132 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.parte_322Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cutscene part1", false);
}
gdjs.parte_322Code.localVariables.length = 0;
}
gdjs.parte_322Code.idToCallbackMap.set(15408132, gdjs.parte_322Code.asyncCallback15408132);
gdjs.parte_322Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.parte_322Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.parte_322Code.asyncCallback15408132(runtimeScene, asyncObjectsList)), 15408132, asyncObjectsList);
}
}

}


};gdjs.parte_322Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite20"), gdjs.parte_322Code.GDNewSprite20Objects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.parte_322Code.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDpersonagemObjects1Objects, gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDNewSprite20Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.parte_322Code.GDNewSprite20Objects1 */
{for(var i = 0, len = gdjs.parte_322Code.GDNewSprite20Objects1.length ;i < len;++i) {
    gdjs.parte_322Code.GDNewSprite20Objects1[i].getBehavior("Animation").setAnimationName("con");
}
}

{ //Subevents
gdjs.parte_322Code.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.parte_322Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.parte_322Code.GDpersonagemObjects1);
{for(var i = 0, len = gdjs.parte_322Code.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.parte_322Code.GDpersonagemObjects1[i].getBehavior("Animation").setAnimationName("andando");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.anyKeyPressed(runtimeScene));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.parte_322Code.GDpersonagemObjects1);
{for(var i = 0, len = gdjs.parte_322Code.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.parte_322Code.GDpersonagemObjects1[i].getBehavior("Animation").setAnimationName("parado");
}
}
}

}


{



}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.parte_322Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ESPINHOS"), gdjs.parte_322Code.GDESPINHOSObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.parte_322Code.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDpersonagemObjects1Objects, gdjs.parte_322Code.mapOfGDgdjs_9546parte_9595322Code_9546GDESPINHOSObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.parte_322Code.GDpersonagemObjects1 */
{for(var i = 0, len = gdjs.parte_322Code.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.parte_322Code.GDpersonagemObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "parte 2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("moedastext"), gdjs.parte_322Code.GDmoedastextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.parte_322Code.GDmoedastextObjects1.length;i<l;++i) {
    if ( gdjs.parte_322Code.GDmoedastextObjects1[i].getBehavior("Text").getText() == "moedas: 5" ) {
        isConditionTrue_0 = true;
        gdjs.parte_322Code.GDmoedastextObjects1[k] = gdjs.parte_322Code.GDmoedastextObjects1[i];
        ++k;
    }
}
gdjs.parte_322Code.GDmoedastextObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.parte_322Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.parte_322Code.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.parte_322Code.GDpersonagemObjects1.length;i<l;++i) {
    if ( gdjs.parte_322Code.GDpersonagemObjects1[i].getY() > 1800 ) {
        isConditionTrue_0 = true;
        gdjs.parte_322Code.GDpersonagemObjects1[k] = gdjs.parte_322Code.GDpersonagemObjects1[i];
        ++k;
    }
}
gdjs.parte_322Code.GDpersonagemObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "parte 2", false);
}
}

}


};

gdjs.parte_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.parte_322Code.GDNewSprite4Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite4Objects2.length = 0;
gdjs.parte_322Code.GDNewSpriteObjects1.length = 0;
gdjs.parte_322Code.GDNewSpriteObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite2Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite2Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite3Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite3Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite5Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite5Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite6Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite6Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite7Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite7Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite8Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite8Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite9Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite9Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite10Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite10Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite11Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite11Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite12Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite12Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite13Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite13Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite14Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite14Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite16Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite16Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite17Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite17Objects2.length = 0;
gdjs.parte_322Code.GDESPINHOSObjects1.length = 0;
gdjs.parte_322Code.GDESPINHOSObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite18Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite18Objects2.length = 0;
gdjs.parte_322Code.GDMOEDINHAObjects1.length = 0;
gdjs.parte_322Code.GDMOEDINHAObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite19Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite19Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite20Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite20Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite23Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite23Objects2.length = 0;
gdjs.parte_322Code.GDmoedastextObjects1.length = 0;
gdjs.parte_322Code.GDmoedastextObjects2.length = 0;
gdjs.parte_322Code.GDNewTextObjects1.length = 0;
gdjs.parte_322Code.GDNewTextObjects2.length = 0;
gdjs.parte_322Code.GDNewPanelSprite4Objects1.length = 0;
gdjs.parte_322Code.GDNewPanelSprite4Objects2.length = 0;
gdjs.parte_322Code.GDchaoObjects1.length = 0;
gdjs.parte_322Code.GDchaoObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite15Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite15Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite22Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite22Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite21Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite21Objects2.length = 0;
gdjs.parte_322Code.GDpersonagemObjects1.length = 0;
gdjs.parte_322Code.GDpersonagemObjects2.length = 0;
gdjs.parte_322Code.GDNewBitmapTextObjects1.length = 0;
gdjs.parte_322Code.GDNewBitmapTextObjects2.length = 0;
gdjs.parte_322Code.GDNewBitmapText2Objects1.length = 0;
gdjs.parte_322Code.GDNewBitmapText2Objects2.length = 0;

gdjs.parte_322Code.eventsList3(runtimeScene);
gdjs.parte_322Code.GDNewSprite4Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite4Objects2.length = 0;
gdjs.parte_322Code.GDNewSpriteObjects1.length = 0;
gdjs.parte_322Code.GDNewSpriteObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite2Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite2Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite3Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite3Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite5Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite5Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite6Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite6Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite7Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite7Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite8Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite8Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite9Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite9Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite10Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite10Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite11Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite11Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite12Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite12Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite13Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite13Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite14Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite14Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite16Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite16Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite17Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite17Objects2.length = 0;
gdjs.parte_322Code.GDESPINHOSObjects1.length = 0;
gdjs.parte_322Code.GDESPINHOSObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite18Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite18Objects2.length = 0;
gdjs.parte_322Code.GDMOEDINHAObjects1.length = 0;
gdjs.parte_322Code.GDMOEDINHAObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite19Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite19Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite20Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite20Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite23Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite23Objects2.length = 0;
gdjs.parte_322Code.GDmoedastextObjects1.length = 0;
gdjs.parte_322Code.GDmoedastextObjects2.length = 0;
gdjs.parte_322Code.GDNewTextObjects1.length = 0;
gdjs.parte_322Code.GDNewTextObjects2.length = 0;
gdjs.parte_322Code.GDNewPanelSprite4Objects1.length = 0;
gdjs.parte_322Code.GDNewPanelSprite4Objects2.length = 0;
gdjs.parte_322Code.GDchaoObjects1.length = 0;
gdjs.parte_322Code.GDchaoObjects2.length = 0;
gdjs.parte_322Code.GDNewSprite15Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite15Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite22Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite22Objects2.length = 0;
gdjs.parte_322Code.GDNewSprite21Objects1.length = 0;
gdjs.parte_322Code.GDNewSprite21Objects2.length = 0;
gdjs.parte_322Code.GDpersonagemObjects1.length = 0;
gdjs.parte_322Code.GDpersonagemObjects2.length = 0;
gdjs.parte_322Code.GDNewBitmapTextObjects1.length = 0;
gdjs.parte_322Code.GDNewBitmapTextObjects2.length = 0;
gdjs.parte_322Code.GDNewBitmapText2Objects1.length = 0;
gdjs.parte_322Code.GDNewBitmapText2Objects2.length = 0;


return;

}

gdjs['parte_322Code'] = gdjs.parte_322Code;
