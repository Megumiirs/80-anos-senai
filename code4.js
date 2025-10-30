gdjs.PARTE_323_32TORIACode = {};
gdjs.PARTE_323_32TORIACode.localVariables = [];
gdjs.PARTE_323_32TORIACode.idToCallbackMap = new Map();
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1_1final = [];

gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final = [];

gdjs.PARTE_323_32TORIACode.GDvilaoObjects1_1final = [];

gdjs.PARTE_323_32TORIACode.GDfundoObjects1= [];
gdjs.PARTE_323_32TORIACode.GDfundoObjects2= [];
gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1= [];
gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects2= [];
gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1= [];
gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects2= [];
gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1= [];
gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects2= [];
gdjs.PARTE_323_32TORIACode.GDNewSpriteObjects1= [];
gdjs.PARTE_323_32TORIACode.GDNewSpriteObjects2= [];
gdjs.PARTE_323_32TORIACode.GDplataforma1Objects1= [];
gdjs.PARTE_323_32TORIACode.GDplataforma1Objects2= [];
gdjs.PARTE_323_32TORIACode.GDplataforma2Objects1= [];
gdjs.PARTE_323_32TORIACode.GDplataforma2Objects2= [];
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1= [];
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2= [];
gdjs.PARTE_323_32TORIACode.GDvilaoObjects1= [];
gdjs.PARTE_323_32TORIACode.GDvilaoObjects2= [];
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1= [];
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects2= [];
gdjs.PARTE_323_32TORIACode.GDPORTALObjects1= [];
gdjs.PARTE_323_32TORIACode.GDPORTALObjects2= [];
gdjs.PARTE_323_32TORIACode.GDcaixametalica2Objects1= [];
gdjs.PARTE_323_32TORIACode.GDcaixametalica2Objects2= [];
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1= [];
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite2Objects1= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite2Objects2= [];
gdjs.PARTE_323_32TORIACode.GDpontos2Objects1= [];
gdjs.PARTE_323_32TORIACode.GDpontos2Objects2= [];
gdjs.PARTE_323_32TORIACode.GDNewPanelSprite4Objects1= [];
gdjs.PARTE_323_32TORIACode.GDNewPanelSprite4Objects2= [];
gdjs.PARTE_323_32TORIACode.GDchaoObjects1= [];
gdjs.PARTE_323_32TORIACode.GDchaoObjects2= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite15Objects1= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite15Objects2= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite22Objects1= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite22Objects2= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite21Objects1= [];
gdjs.PARTE_323_32TORIACode.GDNewSprite21Objects2= [];
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1= [];
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2= [];
gdjs.PARTE_323_32TORIACode.GDNewBitmapTextObjects1= [];
gdjs.PARTE_323_32TORIACode.GDNewBitmapTextObjects2= [];
gdjs.PARTE_323_32TORIACode.GDNewBitmapText2Objects1= [];
gdjs.PARTE_323_32TORIACode.GDNewBitmapText2Objects2= [];


gdjs.PARTE_323_32TORIACode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("caixa_metalica"), gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1);
/* Reuse gdjs.PARTE_323_32TORIACode.GDvilaoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1.length;i<l;++i) {
    if ( gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1[i].isCollidingWithPoint((( gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[0].getPointX("Point")), (( gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[0].getPointY("Point"))) ) {
        isConditionTrue_0 = true;
        gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1[k] = gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1[i];
        ++k;
    }
}
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDvilaoObjects1 */
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.PARTE_323_32TORIACode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("caixa_metalica"), gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1);
/* Reuse gdjs.PARTE_323_32TORIACode.GDvilaoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1.length;i<l;++i) {
    if ( gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1[i].isCollidingWithPoint((( gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[0].getPointX("Point")), (( gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[0].getPointY("Point"))) ) {
        isConditionTrue_0 = true;
        gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1[k] = gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1[i];
        ++k;
    }
}
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDvilaoObjects1 */
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects2Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDvilaoObjects2Objects = Hashtable.newFrom({"vilao": gdjs.PARTE_323_32TORIACode.GDvilaoObjects2});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDPORTALObjects1Objects = Hashtable.newFrom({"PORTAL": gdjs.PARTE_323_32TORIACode.GDPORTALObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDvilaoObjects1Objects = Hashtable.newFrom({"vilao": gdjs.PARTE_323_32TORIACode.GDvilaoObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDdisquete_95959595moedasObjects1Objects = Hashtable.newFrom({"disquete_moedas": gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDcomputador_95959595moedasObjects1Objects = Hashtable.newFrom({"computador_moedas": gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDmonitores_95959595moedasObjects1Objects = Hashtable.newFrom({"monitores_moedas": gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1});
gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDBoudaryObjects1Objects = Hashtable.newFrom({"Boudary": gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1});
gdjs.PARTE_323_32TORIACode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length !== 0 ? gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[0] : null), true, "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, (( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[0].getPointX("")) - 1000, (( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[0].getPointY("")) - 1000, (( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[0].getPointX("")) + 1000, (( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[0].getPointY("")) + 1000, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("vilao"), gdjs.PARTE_323_32TORIACode.GDvilaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length;i<l;++i) {
    if ( gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[k] = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i];
        ++k;
    }
}
gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDvilaoObjects1 */
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.PARTE_323_32TORIACode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("vilao"), gdjs.PARTE_323_32TORIACode.GDvilaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length;i<l;++i) {
    if ( !(gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[k] = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i];
        ++k;
    }
}
gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDvilaoObjects1 */
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDvilaoObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.PARTE_323_32TORIACode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1.length = 0;

gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length = 0;

gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1_1final.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final.length = 0;
gdjs.PARTE_323_32TORIACode.GDvilaoObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2);
gdjs.copyArray(runtimeScene.getObjects("vilao"), gdjs.PARTE_323_32TORIACode.GDvilaoObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects2Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDvilaoObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length; j < jLen ; ++j) {
        if ( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final.indexOf(gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[j]) === -1 )
            gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final.push(gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.PARTE_323_32TORIACode.GDvilaoObjects2.length; j < jLen ; ++j) {
        if ( gdjs.PARTE_323_32TORIACode.GDvilaoObjects1_1final.indexOf(gdjs.PARTE_323_32TORIACode.GDvilaoObjects2[j]) === -1 )
            gdjs.PARTE_323_32TORIACode.GDvilaoObjects1_1final.push(gdjs.PARTE_323_32TORIACode.GDvilaoObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boudary"), gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2);
for (var i = 0, k = 0, l = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length;i<l;++i) {
    if ( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[i].getY() > (( gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2.length === 0 ) ? 0 :gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[k] = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[i];
        ++k;
    }
}
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1_1final.indexOf(gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2[j]) === -1 )
            gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1_1final.push(gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length; j < jLen ; ++j) {
        if ( gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final.indexOf(gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[j]) === -1 )
            gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final.push(gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1_1final, gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1);
gdjs.copyArray(gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1_1final, gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
gdjs.copyArray(gdjs.PARTE_323_32TORIACode.GDvilaoObjects1_1final, gdjs.PARTE_323_32TORIACode.GDvilaoObjects1);
}
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PORTAL"), gdjs.PARTE_323_32TORIACode.GDPORTALObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDPORTALObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cutscene part3", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[i].getBehavior("Animation").setAnimationName("andando");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.anyKeyPressed(runtimeScene));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[i].getBehavior("Animation").setAnimationName("andando");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
gdjs.copyArray(runtimeScene.getObjects("vilao"), gdjs.PARTE_323_32TORIACode.GDvilaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDvilaoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "PARTE 3 TORIA", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("disquete_moedas"), gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDdisquete_95959595moedasObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1 */
gdjs.copyArray(runtimeScene.getObjects("pontos2"), gdjs.PARTE_323_32TORIACode.GDpontos2Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpontos2Objects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpontos2Objects1[i].getBehavior("Text").setText("itens coletados: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("computador_moedas"), gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDcomputador_95959595moedasObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1 */
gdjs.copyArray(runtimeScene.getObjects("pontos2"), gdjs.PARTE_323_32TORIACode.GDpontos2Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpontos2Objects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpontos2Objects1[i].getBehavior("Text").setText("itens coletados: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("monitores_moedas"), gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDmonitores_95959595moedasObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1 */
gdjs.copyArray(runtimeScene.getObjects("pontos2"), gdjs.PARTE_323_32TORIACode.GDpontos2Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.PARTE_323_32TORIACode.GDpontos2Objects1.length ;i < len;++i) {
    gdjs.PARTE_323_32TORIACode.GDpontos2Objects1[i].getBehavior("Text").setText("itens coletados: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boudary"), gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDpersonagemObjects1Objects, gdjs.PARTE_323_32TORIACode.mapOfGDgdjs_9546PARTE_9595323_959532TORIACode_9546GDBoudaryObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "PARTE 3 TORIA", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.PARTE_323_32TORIACode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PARTE_323_32TORIACode.GDfundoObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDfundoObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSpriteObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSpriteObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma1Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma1Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDvilaoObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDPORTALObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDPORTALObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixametalica2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixametalica2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDpontos2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDpontos2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewPanelSprite4Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewPanelSprite4Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDchaoObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDchaoObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite15Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite15Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite22Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite22Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite21Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite21Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapTextObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapTextObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapText2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapText2Objects2.length = 0;

gdjs.PARTE_323_32TORIACode.eventsList2(runtimeScene);
gdjs.PARTE_323_32TORIACode.GDfundoObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDfundoObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDdisquete_9595moedasObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDcomputador_9595moedasObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDmonitores_9595moedasObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSpriteObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSpriteObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma1Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma1Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDplataforma2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDvilaoObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDvilaoObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixa_9595metalicaObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDPORTALObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDPORTALObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixametalica2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDcaixametalica2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDBoudaryObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDpontos2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDpontos2Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewPanelSprite4Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewPanelSprite4Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDchaoObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDchaoObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite15Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite15Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite22Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite22Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite21Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewSprite21Objects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDpersonagemObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapTextObjects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapTextObjects2.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapText2Objects1.length = 0;
gdjs.PARTE_323_32TORIACode.GDNewBitmapText2Objects2.length = 0;


return;

}

gdjs['PARTE_323_32TORIACode'] = gdjs.PARTE_323_32TORIACode;
