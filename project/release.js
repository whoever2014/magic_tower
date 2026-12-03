// 网页版（GitHub Pages）的发布设置。本地（含编辑器）main.release 是 null，就是完整版；
// 拼网页版时 tools/build-web.sh 把它换成 main.releaseWeb。由 project/plugins.js 读取。
main.releaseWeb = {
	// 网页版能读的存档：只认主塔 0–20 层
	floors: /^floor_(\d|1\d|20)$/,
	// 封住通往 0–20 层以外的出口（写法同 project/rounds/roundN.js：格子改成什么、null 表示删掉）
	overlay: {
		// 地下 1 层的楼梯
		"floor_0": { "map": { "1,1": 0 }, "changeFloor": { "1,1": null } },
		// 去魔塔 1 层的传送阵（要地下 5 层仙子开）
		"floor_9": { "changeFloor": { "1,1": null } },
		// 吸血鬼身后的幻境入口、四角的法阵
		"floor_20": { "changeFloor": { "6,1": null, "4,4": null, "8,4": null, "4,8": null, "8,8": null } }
	},
	// 打倒最后的怪之后的结局：接在这只怪原来的战后事件后面。通关（win）以剩余体力为分数，可以记录 ID 上传到排行榜，然后回标题
	end: {
		floorId: "floor_20",
		enemy: "vampire",
		action: [
			{ "type": "setCurtain", "color": [0, 0, 0, 1], "time": 500 },
			"\t[第一部 完]恭喜你打倒了吸血鬼！\n魔塔 v1.0 到这里就结束了，后面的故事敬请期待。感谢游玩。",
			{ "type": "win", "reason": "第一部 完" }
		]
	}
};
main.release = null;
