//===================================================
//
// main
//
//===================================================

//===================================================
// onStart
//===================================================
cc.game.onStart = function () {
	cc.log("cocos2d-x version: " + cc.ENGINE_VERSION);
	cc.log("cc.game.onStartが呼ばれました");

	if (cc.sys.isBrowser) {
		cc.Audio.WebAudio = true;
	}

	cc.view.setFrameSize(1920, 1080);
	ScreenManager.init();

	// 各シーンを登録 (クラスを登録)
	gSceneManager.registerScene("TitleScene", TitleScene);
	gSceneManager.registerScene("PrologueScene", PrologueScene);
	gSceneManager.registerScene("GameBaseScene", GameBaseScene);
	gSceneManager.registerScene("ResultScene", ResultScene);

	// 最初のシーンに遷移
	gSceneManager.goScene("GameBaseScene");
};

cc.game.run();

gScreenMode = 1;
