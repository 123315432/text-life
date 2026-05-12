(function() {
	//#region src/data/achievements.ts
	var ACHIEVEMENTS = [
		{
			id: "bright-face",
			name: "天生主角",
			nameEn: "Natural Lead",
			desc: "颜值达到 90。",
			descEn: "Reach 90 Looks.",
			test: (state) => state.stats.appearance >= 90
		},
		{
			id: "brainstorm",
			name: "脑内宇宙",
			nameEn: "Inner Cosmos",
			desc: "智力达到 90。",
			descEn: "Reach 90 Intellect.",
			test: (state) => state.stats.intelligence >= 90
		},
		{
			id: "iron-body",
			name: "钢铁之躯",
			nameEn: "Iron Body",
			desc: "体魄达到 90。",
			descEn: "Reach 90 Body.",
			test: (state) => state.stats.physique >= 90
		},
		{
			id: "lucky-star",
			name: "欧皇降临",
			nameEn: "Blessed Roll",
			desc: "运气达到 90。",
			descEn: "Reach 90 Luck.",
			test: (state) => state.stats.luck >= 90
		},
		{
			id: "joy-spark",
			name: "快乐源泉",
			nameEn: "Joy Spring",
			desc: "幸福达到 90。",
			descEn: "Reach 90 Joy.",
			test: (state) => state.stats.happiness >= 90
		},
		{
			id: "all-rounder",
			name: "全能人生",
			nameEn: "All-Round Life",
			desc: "五维全部达到 70。",
			descEn: "Reach 70 in all five stats.",
			test: (state) => state.stats.appearance >= 70 && state.stats.intelligence >= 70 && state.stats.physique >= 70 && state.stats.luck >= 70 && state.stats.happiness >= 70
		},
		{
			id: "career-choice",
			name: "职业启航",
			nameEn: "Career Launch",
			desc: "成功选择职业。",
			descEn: "Choose a career.",
			test: (state) => state.careerId !== null
		},
		{
			id: "longevity",
			name: "长寿者",
			nameEn: "Long-Lived",
			desc: "活到 90 岁以上。",
			descEn: "Reach age 90.",
			test: (state) => state.age >= 90
		},
		{
			id: "century",
			name: "百岁人生",
			nameEn: "Century Life",
			desc: "活到 100 岁以上。",
			descEn: "Reach age 100.",
			test: (state) => state.age >= 100
		},
		{
			id: "reincarnate",
			name: "转世者",
			nameEn: "Reborn",
			desc: "完成一次转世。",
			descEn: "Complete one rebirth.",
			test: (state) => state.generation > 1
		},
		{
			id: "third-life",
			name: "三世行者",
			nameEn: "Third-Life Walker",
			desc: "进入第三世人生。",
			descEn: "Enter your third lifetime.",
			test: (state) => state.generation >= 3
		},
		{
			id: "warm-hearted",
			name: "温柔底色",
			nameEn: "Warm-Hearted",
			desc: "留下温暖的人生印记。",
			descEn: "Leave a warm mark on your life.",
			test: (state) => state.flags.includes("warm")
		},
		{
			id: "born-leader",
			name: "带队的人",
			nameEn: "Born Leader",
			desc: "做出一次带领他人的选择。",
			descEn: "Make a choice that leads others.",
			test: (state) => state.flags.includes("leader")
		},
		{
			id: "many-paths",
			name: "多路人生",
			nameEn: "Many Paths",
			desc: "解锁医生、旅行者或创业者职业。",
			descEn: "Unlock the Doctor, Traveler, or Founder career.",
			test: (state) => state.careerId === "doctor" || state.careerId === "traveler" || state.careerId === "founder"
		}
	];
	//#endregion
	//#region src/data/careers.ts
	var CAREERS = [
		{
			id: "scholar",
			name: "学者",
			nameEn: "Scholar",
			desc: "靠智力吃饭，越钻越深。",
			descEn: "Lives by intellect and keeps digging deeper.",
			tags: ["study", "logic"],
			entryBonus: {
				intelligence: 6,
				happiness: 1
			},
			yearlyBonus: {
				intelligence: 2,
				luck: 1
			}
		},
		{
			id: "athlete",
			name: "运动员",
			nameEn: "Athlete",
			desc: "身体就是资本，强度换回报。",
			descEn: "Turns physical discipline into a career.",
			tags: ["sport", "discipline"],
			entryBonus: {
				physique: 6,
				happiness: 1
			},
			yearlyBonus: {
				physique: 2,
				luck: 1
			}
		},
		{
			id: "artist",
			name: "艺术家",
			nameEn: "Artist",
			desc: "把感受变成作品，颜值和幸福都涨。",
			descEn: "Turns feelings into work, gaining looks and joy.",
			tags: ["art", "social"],
			entryBonus: {
				appearance: 4,
				happiness: 3
			},
			yearlyBonus: {
				appearance: 1,
				happiness: 2
			}
		},
		{
			id: "engineer",
			name: "工程师",
			nameEn: "Engineer",
			desc: "逻辑和稳定性是你的工地。",
			descEn: "Builds with logic, stability, and patience.",
			tags: ["study", "work"],
			entryBonus: {
				intelligence: 5,
				physique: 1
			},
			yearlyBonus: {
				intelligence: 2,
				luck: 1
			}
		},
		{
			id: "manager",
			name: "管理者",
			nameEn: "Manager",
			desc: "在复杂关系里找平衡，把人和目标拧到一起。",
			descEn: "Balances messy human systems and aligns people with goals.",
			tags: ["social", "work"],
			entryBonus: {
				happiness: 3,
				luck: 2
			},
			yearlyBonus: {
				happiness: 1,
				intelligence: 1
			}
		},
		{
			id: "doctor",
			name: "医生",
			nameEn: "Doctor",
			desc: "和时间赛跑，也和自己的体力赛跑。",
			descEn: "Races against time, illness, and personal endurance.",
			tags: ["study", "warm"],
			entryBonus: {
				intelligence: 4,
				physique: 2
			},
			yearlyBonus: {
				intelligence: 1,
				physique: 1
			}
		},
		{
			id: "traveler",
			name: "旅行者",
			nameEn: "Traveler",
			desc: "把世界当地图，靠运气和体力闯关。",
			descEn: "Treats the world as a map and survives on luck and stamina.",
			tags: ["risk", "adventure"],
			entryBonus: {
				luck: 4,
				physique: 2
			},
			yearlyBonus: {
				luck: 2,
				physique: 1
			}
		},
		{
			id: "founder",
			name: "创业者",
			nameEn: "Founder",
			desc: "把不确定性当燃料，靠判断和好运续航。",
			descEn: "Uses uncertainty as fuel and runs on judgment plus luck.",
			tags: ["risk", "leader"],
			entryBonus: {
				luck: 4,
				intelligence: 2
			},
			yearlyBonus: {
				luck: 1,
				intelligence: 1
			}
		}
	];
	//#endregion
	//#region src/data/challenges.ts
	function boundedPercent(value, target) {
		if (target <= 0) return value > 0 ? 100 : 0;
		return Math.max(0, Math.min(100, Math.round(value / target * 100)));
	}
	function completedAchievementCount(state) {
		return Math.max(0, state.achievements.length - state.challengeAchievementBaseline);
	}
	function lifeChoiceCount(state) {
		return state.challengeChoiceCount;
	}
	var CHALLENGES = [
		{
			id: "frail-spark",
			name: "病弱微光",
			nameEn: "Frail Spark",
			desc: "体魄大幅降低，用更谨慎的一生把身体重新养回来。",
			descEn: "Start with a much weaker body and rebuild it through careful living.",
			badge: "微光未灭",
			badgeEn: "Spark Unbroken",
			difficulty: "困难",
			difficultyEn: "Hard",
			initialEffects: {
				physique: -26,
				happiness: -6,
				intelligence: 4
			},
			startingFlags: ["challenge", "frail"],
			goals: [
				{
					id: "reach-60",
					label: "活到 60 岁",
					labelEn: "Reach age 60",
					target: 60,
					progress: (state) => state.age
				},
				{
					id: "body-65",
					label: "体魄达到 65",
					labelEn: "Raise Body to 65",
					target: 65,
					progress: (state) => state.stats.physique
				},
				{
					id: "joy-70",
					label: "幸福达到 70",
					labelEn: "Raise Joy to 70",
					target: 70,
					progress: (state) => state.stats.happiness
				}
			]
		},
		{
			id: "humble-climb",
			name: "寒门逆袭",
			nameEn: "Humble Climb",
			desc: "运气和幸福偏低开局，靠职业、学习和长期积累翻盘。",
			descEn: "Begin with low luck and joy, then climb through work, study, and time.",
			badge: "从低处起身",
			badgeEn: "Risen From Low Ground",
			difficulty: "挑战",
			difficultyEn: "Challenge",
			initialEffects: {
				luck: -14,
				happiness: -10,
				intelligence: -4
			},
			startingFlags: ["challenge", "humble"],
			goals: [
				{
					id: "choose-career",
					label: "选择职业",
					labelEn: "Choose a career",
					target: 1,
					progress: (state) => state.careerId ? 1 : 0
				},
				{
					id: "intellect-80",
					label: "智力达到 80",
					labelEn: "Raise Intellect to 80",
					target: 80,
					progress: (state) => state.stats.intelligence
				},
				{
					id: "four-achievements",
					label: "解锁 4 项成就",
					labelEn: "Unlock 4 achievements",
					target: 4,
					progress: completedAchievementCount
				}
			]
		},
		{
			id: "storm-runner",
			name: "风暴旅人",
			nameEn: "Storm Runner",
			desc: "体魄和运气受损，但每一次选择都在替你积累穿越风暴的履历。",
			descEn: "Start with damaged body and luck, then build a record of surviving choices.",
			badge: "穿过风暴",
			badgeEn: "Through the Storm",
			difficulty: "挑战",
			difficultyEn: "Challenge",
			initialEffects: {
				physique: -10,
				luck: -10,
				happiness: 4
			},
			startingFlags: ["challenge", "storm"],
			goals: [
				{
					id: "twenty-five-choices",
					label: "记录 25 次人生片段",
					labelEn: "Record 25 life fragments",
					target: 25,
					progress: lifeChoiceCount
				},
				{
					id: "luck-75",
					label: "运气达到 75",
					labelEn: "Raise Luck to 75",
					target: 75,
					progress: (state) => state.stats.luck
				},
				{
					id: "age-45",
					label: "活到 45 岁",
					labelEn: "Reach age 45",
					target: 45,
					progress: (state) => state.age
				}
			]
		}
	];
	var SETTLEMENT_BADGES = [
		{
			id: "challenge-complete",
			name: "挑战完成",
			nameEn: "Challenge Complete",
			desc: "本世命运挑战目标全部达成。",
			descEn: "Complete every goal of the active fate challenge.",
			test: (state, summary) => summary.challengeId !== null && summary.challengeTotalGoals > 0 && summary.challengeCompletedGoals === summary.challengeTotalGoals && summary.challengeCompletion === 100 && getChallengeProgress(state)?.completion === 100
		},
		{
			id: "long-road",
			name: "长路走完",
			nameEn: "Long Road",
			desc: "活到 80 岁以上。",
			descEn: "Reach age 80 or beyond.",
			test: (_state, summary) => summary.age >= 80
		},
		{
			id: "high-score-life",
			name: "高分人生",
			nameEn: "High-Score Life",
			desc: "人生评分达到 900。",
			descEn: "Reach a life score of 900.",
			test: (_state, summary) => summary.score >= 900
		},
		{
			id: "many-medals",
			name: "满架勋章",
			nameEn: "Medal Shelf",
			desc: "结算时拥有 5 项以上成就。",
			descEn: "End life with at least 5 achievements.",
			test: (_state, summary) => summary.achievements.length >= 5
		}
	];
	function getChallengeById(challengeId) {
		return CHALLENGES.find((challenge) => challenge.id === challengeId) ?? null;
	}
	function getChallengeProgress(state) {
		if (!state.challengeApplied) return null;
		const challenge = getChallengeById(state.challengeId);
		if (!challenge) return null;
		const goals = challenge.goals.map((goal) => {
			const rawValue = goal.progress(state);
			const value = Number.isFinite(rawValue) ? Math.max(0, Math.round(rawValue)) : 0;
			const percent = boundedPercent(value, goal.target);
			return {
				id: goal.id,
				label: goal.label,
				labelEn: goal.labelEn,
				value,
				target: goal.target,
				percent,
				complete: value >= goal.target
			};
		});
		const completed = goals.filter((goal) => goal.complete).length;
		const total = goals.length;
		return {
			challenge,
			goals,
			completed,
			total,
			completion: total > 0 ? Math.round(completed / total * 100) : 0
		};
	}
	function getSettlementBadgeIds(state, summary) {
		return SETTLEMENT_BADGES.filter((badge) => badge.test(state, summary)).map((badge) => badge.id);
	}
	//#endregion
	//#region src/data/events.ts
	var c = (label, hint, effects = {}, extra = {}) => ({
		label,
		hint,
		effects,
		...extra
	});
	var t = (stateText) => () => stateText;
	var EVENT_POOL = [
		{
			id: "child-candy",
			stages: ["childhood"],
			title: "糖罐失守",
			text: t("你踮脚偷到一颗糖，甜味把整天都点亮了。"),
			tags: ["happiness", "risk"],
			baseWeight: 8,
			choices: [
				c("分给别人", "换来人缘。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["social"] }),
				c("藏起来慢慢吃", "稳稳当当。", {
					happiness: 1,
					intelligence: 1
				}),
				c("继续偷第二颗", "贪心也有代价。", {
					luck: 2,
					appearance: 1
				}, { addFlags: ["greedy"] })
			]
		},
		{
			id: "child-doodle",
			stages: ["childhood"],
			title: "课桌涂鸦",
			text: t("你在课桌边角画出一个自己的小世界。"),
			tags: ["art", "study"],
			baseWeight: 7,
			choices: [
				c("认真画满", "想象力上头。", {
					appearance: 1,
					intelligence: 2
				}, { addFlags: ["creative"] }),
				c("立刻擦掉", "稳住纪律。", {
					intelligence: 1,
					happiness: -1
				}),
				c("拉同桌一起画", "社交启动。", {
					appearance: 1,
					happiness: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "child-rain",
			stages: ["childhood"],
			title: "雨天水坑",
			text: t("一场雨把操场变成了天然游乐场。"),
			tags: ["sport", "happiness"],
			baseWeight: 7,
			choices: [
				c("冲进去跳", "玩得很嗨。", {
					physique: 2,
					happiness: 2
				}),
				c("站在旁边看", "安全但无聊。", {
					intelligence: 1,
					happiness: -1
				}),
				c("叫大家一起比赛", "小队长诞生。", {
					luck: 1,
					happiness: 2
				}, { addFlags: ["leader"] })
			]
		},
		{
			id: "child-speech",
			stages: ["childhood"],
			title: "第一次发言",
			text: t("老师点你站起来讲一句话。"),
			tags: ["social", "study"],
			baseWeight: 6,
			choices: [
				c("大声回答", "胆子长出来了。", {
					appearance: 1,
					intelligence: 1,
					happiness: 1
				}),
				c("小声念完", "勉强过关。", { intelligence: 1 }),
				c("装病逃掉", "保住了脸面。", {
					luck: 1,
					happiness: -1
				}, { addFlags: ["avoid"] })
			]
		},
		{
			id: "child-cat",
			stages: ["childhood"],
			title: "流浪猫蹭腿",
			text: t("一只脏兮兮的小猫把你选成了临时家人。"),
			tags: ["happiness", "warm"],
			baseWeight: 6,
			choices: [
				c("收养它", "心软的人运气不会太差。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("喂完就走", "留一点温柔。", { happiness: 1 }),
				c("拍照发出去", "社交圈加分。", {
					appearance: 1,
					happiness: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "child-fever",
			stages: ["childhood"],
			title: "夜里发烧",
			text: t("体温升上去的时候，你第一次知道身体也会闹脾气。"),
			tags: ["physique", "family"],
			baseWeight: 8,
			choices: [
				c("乖乖喝药", "恢复得快。", {
					physique: 2,
					happiness: 1
				}),
				c("坚持看动画", "拖了点进度。", {
					happiness: 1,
					physique: -1
				}),
				c("硬撑着去玩", "太倔了。", {
					physique: -2,
					luck: 1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "teen-exam",
			stages: ["teen"],
			title: "月考翻车",
			text: t("一张试卷把你的短板照得很亮。"),
			tags: ["study"],
			baseWeight: 9,
			choices: [
				c("连夜补课", "补回一些分数。", {
					intelligence: 2,
					happiness: -1
				}, { addFlags: ["bookish"] }),
				c("先睡一觉", "脑子更清醒。", {
					happiness: 1,
					luck: 1
				}),
				c("甩锅给题太难", "压力转移。", {
					appearance: 1,
					happiness: -1
				})
			]
		},
		{
			id: "teen-race",
			stages: ["teen"],
			title: "运动会接力",
			text: t("跑道上只有速度和呼吸。"),
			tags: ["sport"],
			baseWeight: 8,
			choices: [
				c("全力冲刺", "体能兑现。", {
					physique: 2,
					luck: 1
				}),
				c("稳住节奏", "没那么惊险。", {
					physique: 1,
					intelligence: 1
				}),
				c("故意炫一下", "场面感拉满。", {
					appearance: 1,
					happiness: 1
				})
			]
		},
		{
			id: "teen-radio",
			stages: ["teen"],
			title: "校园广播招募",
			text: t("广播室缺人，你被推到门口。"),
			tags: ["social", "art"],
			baseWeight: 7,
			choices: [
				c("报名试音", "声音开始有分量。", {
					appearance: 1,
					happiness: 2
				}, { addFlags: ["social"] }),
				c("推荐别人", "当个好人。", {
					luck: 1,
					happiness: 1
				}),
				c("直接拒绝", "保住舒适区。", {
					intelligence: 1,
					happiness: -1
				})
			]
		},
		{
			id: "teen-note",
			stages: ["teen"],
			title: "传纸条",
			text: t("一张折得很小的纸条落到你的桌上。"),
			tags: ["social", "happiness"],
			baseWeight: 8,
			choices: [
				c("认真回信", "关系开始发芽。", {
					appearance: 1,
					happiness: 2
				}, { addFlags: ["romance"] }),
				c("写得很短", "礼貌但克制。", {
					intelligence: 1,
					happiness: 1
				}),
				c("装没看见", "有点心虚。", {
					luck: 1,
					happiness: -1
				})
			]
		},
		{
			id: "teen-training",
			stages: ["teen"],
			title: "竞赛训练",
			text: t("你第一次感到，勤奋能把自己拉出原地。"),
			tags: ["study"],
			baseWeight: 7,
			choices: [
				c("继续刷题", "智力上涨。", {
					intelligence: 2,
					luck: 1
				}, { addFlags: ["bookish"] }),
				c("出去透气", "心情好一点。", {
					happiness: 2,
					physique: 1
				}),
				c("拉朋友一起学", "互相卷。", {
					intelligence: 1,
					happiness: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "teen-runaway",
			stages: ["teen"],
			title: "离家半天",
			text: t("你偷偷离开家门，试图证明自己已经长大。"),
			tags: ["risk", "family"],
			baseWeight: 6,
			choices: [
				c("去车站坐一会", "见识到世界。", {
					luck: 1,
					happiness: 1
				}),
				c("逛书店", "书比吵架管用。", { intelligence: 2 }),
				c("提前回家", "关系缓和。", {
					happiness: 1,
					physique: 1
				})
			]
		},
		{
			id: "child-library",
			stages: ["childhood"],
			title: "图书馆迷路",
			text: t("书架像一座小森林，你在里面忘了时间。"),
			tags: ["study", "happiness"],
			baseWeight: 7,
			choices: [
				c("借走厚书", "好奇心被点燃。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["bookish"] }),
				c("找管理员帮忙", "学会求助。", {
					luck: 1,
					happiness: 1
				}, { addFlags: ["social"] }),
				c("躲进角落看漫画", "快乐很具体。", {
					happiness: 2,
					intelligence: 1
				})
			]
		},
		{
			id: "child-broken-vase",
			stages: ["childhood"],
			title: "打碎花瓶",
			text: t("碎片散在地上，屋子突然安静得很响。"),
			tags: ["family", "risk"],
			baseWeight: 6,
			choices: [
				c("主动承认", "信任比花瓶贵。", {
					happiness: 1,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("自己收拾", "手忙脚乱但有担当。", {
					physique: 1,
					intelligence: 1
				}),
				c("推给风", "借口很轻，心很重。", {
					luck: 1,
					happiness: -1
				}, { addFlags: ["avoid"] })
			]
		},
		{
			id: "teen-band",
			stages: ["teen"],
			title: "地下乐队",
			text: t("放学后的排练室里，噪音听起来像自由。"),
			tags: ["art", "social"],
			baseWeight: 7,
			choices: [
				c("担任主唱", "舞台感被唤醒。", {
					appearance: 2,
					happiness: 1
				}, { addFlags: ["creative"] }),
				c("学会贝斯", "节奏感变稳。", {
					intelligence: 1,
					happiness: 2
				}),
				c("负责拉人", "人脉开始成形。", {
					luck: 1,
					happiness: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "teen-parttime",
			stages: ["teen"],
			title: "周末兼职",
			text: t("第一笔自己赚来的钱，摸起来比想象中沉。"),
			tags: ["work", "risk"],
			baseWeight: 6,
			choices: [
				c("攒起来", "延迟满足。", {
					intelligence: 1,
					luck: 1
				}),
				c("请朋友喝奶茶", "快乐被分享。", { happiness: 2 }, { addFlags: ["social"] }),
				c("继续加班", "很拼也很累。", {
					luck: 2,
					physique: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "young-firstjob",
			stages: ["young"],
			title: "第一份工作",
			text: t("成年后的清晨，比上学早一点，也更重一点。"),
			tags: ["work"],
			baseWeight: 8,
			choices: [
				c("埋头做事", "稳定积累。", {
					intelligence: 1,
					physique: 1,
					happiness: 1
				}),
				c("主动争取", "机会更大。", {
					luck: 2,
					appearance: 1
				}),
				c("摸鱼观察", "先摸清规则。", {
					intelligence: 2,
					luck: -1
				})
			]
		},
		{
			id: "young-roommate",
			stages: ["young"],
			title: "合租室友",
			text: t("一间房里，生活习惯比性格更真实。"),
			tags: ["social", "family"],
			baseWeight: 7,
			choices: [
				c("主动做饭", "人缘变好。", {
					happiness: 2,
					appearance: 1
				}, { addFlags: ["warm"] }),
				c("明确分工", "边界清晰。", {
					intelligence: 1,
					luck: 1
				}),
				c("深夜聊天", "关系升级。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "young-hop",
			stages: ["young"],
			title: "跳槽机会",
			text: t("更好的位置、更多的不确定。"),
			tags: ["work", "risk"],
			baseWeight: 8,
			choices: [
				c("直接跳", "运气和胆量一起上场。", {
					luck: 2,
					intelligence: 1
				}),
				c("再等等", "稳一点。", {
					intelligence: 2,
					happiness: 1
				}),
				c("先谈条件", "更成熟的做法。", {
					appearance: 1,
					luck: 1
				})
			]
		},
		{
			id: "young-love",
			stages: ["young"],
			title: "告白现场",
			text: t("你突然发现，心动也会让人发抖。"),
			tags: ["happiness", "social"],
			baseWeight: 7,
			choices: [
				c("大胆接受", "幸福感飙升。", {
					happiness: 3,
					appearance: 1
				}, { addFlags: ["romance"] }),
				c("委婉拒绝", "体面收场。", {
					intelligence: 1,
					happiness: 1
				}),
				c("拖延回复", "悬着更久。", {
					luck: 1,
					happiness: -1
				})
			]
		},
		{
			id: "young-trip",
			stages: ["young"],
			title: "第一次远行",
			text: t("车窗外的风景，比想象中更快翻页。"),
			tags: ["adventure", "luck"],
			baseWeight: 7,
			choices: [
				c("穷游", "意外很多。", {
					luck: 2,
					happiness: 1
				}),
				c("拍照留念", "颜值和记忆都留住。", {
					appearance: 2,
					happiness: 1
				}),
				c("独自乱逛", "自由但危险。", {
					physique: 1,
					luck: 1
				}, { addFlags: ["risk"] })
			]
		},
		{
			id: "young-startup",
			stages: ["young"],
			title: "创业冲动",
			text: t("你觉得自己能把一个念头变成世界。"),
			tags: ["risk", "work"],
			baseWeight: 6,
			choices: [
				c("拉人合伙", "扩张更快。", {
					luck: 2,
					intelligence: 1
				}, { addFlags: ["leader"] }),
				c("先做副业", "风险可控。", {
					intelligence: 2,
					happiness: 1
				}),
				c("孤注一掷", "刺激得很。", {
					luck: 3,
					physique: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "young-emptywallet",
			stages: ["young"],
			title: "存款见底",
			text: t("账单和欲望同时来敲门。"),
			tags: ["work", "luck"],
			baseWeight: 7,
			choices: [
				c("立刻接单", "体力和意志被榨干。", {
					physique: -1,
					intelligence: 1,
					luck: 2
				}),
				c("省吃俭用", "幸福稍微下降。", {
					happiness: -1,
					intelligence: 1
				}),
				c("找朋友借钱", "社交成本上升。", {
					happiness: 1,
					luck: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "young-sideproject",
			stages: ["young"],
			title: "副业上线",
			text: t("你把夜晚攒成一个小产品，等着世界回应。"),
			tags: [
				"work",
				"study",
				"risk"
			],
			baseWeight: 7,
			choices: [
				c("认真打磨", "作品更扎实。", {
					intelligence: 2,
					happiness: 1
				}),
				c("快速发布", "机会先跑起来。", {
					luck: 2,
					intelligence: 1
				}, { addFlags: ["leader"] }),
				c("熬夜冲榜", "数据好看，身体抗议。", {
					luck: 2,
					physique: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "young-city-night",
			stages: ["young"],
			title: "城市夜归",
			text: t("末班车的灯把每个人的疲惫照得很公平。"),
			tags: ["happiness", "work"],
			baseWeight: 7,
			choices: [
				c("给家里打电话", "距离被声音缩短。", { happiness: 2 }, { addFlags: ["warm"] }),
				c("复盘今天", "经验沉淀下来。", { intelligence: 2 }),
				c("买份夜宵", "快乐短暂但有效。", {
					happiness: 1,
					physique: -1
				})
			]
		},
		{
			id: "middle-family",
			stages: ["middle"],
			title: "亲子冲突",
			text: t("你第一次从“被照顾的人”变成“需要解释的人”。"),
			tags: ["family", "happiness"],
			baseWeight: 8,
			choices: [
				c("坐下谈", "关系修补。", {
					happiness: 2,
					intelligence: 1
				}),
				c("先冷静", "避免爆炸。", {
					intelligence: 1,
					luck: 1
				}),
				c("直接让步", "委屈自己。", {
					happiness: 1,
					physique: -1
				})
			]
		},
		{
			id: "middle-checkup",
			stages: ["middle"],
			title: "体检报告",
			text: t("纸上的数字，开始提醒你别再熬夜。"),
			tags: ["physique"],
			baseWeight: 9,
			choices: [
				c("开始健身", "身体回弹。", {
					physique: 2,
					happiness: 1
				}),
				c("调整饮食", "慢一点也行。", {
					physique: 1,
					intelligence: 1
				}),
				c("假装没看见", "问题会回来。", {
					luck: 1,
					happiness: -1
				})
			]
		},
		{
			id: "middle-turn",
			stages: ["middle"],
			title: "中年转向",
			text: t("你开始重新问自己：到底想过怎样的一生？"),
			tags: ["work", "study"],
			baseWeight: 7,
			choices: [
				c("重学一门技能", "智力上升。", {
					intelligence: 2,
					happiness: 1
				}),
				c("换到轻松岗位", "幸福更稳。", {
					happiness: 2,
					physique: 1
				}),
				c("继续硬扛", "韧性更强。", {
					physique: 2,
					luck: 1
				})
			]
		},
		{
			id: "middle-wedding",
			stages: ["middle"],
			title: "朋友婚礼",
			text: t("别人把一生的誓言说出口，你突然也安静了。"),
			tags: ["social", "happiness"],
			baseWeight: 6,
			choices: [
				c("上台祝福", "人缘加分。", {
					appearance: 1,
					happiness: 2
				}),
				c("悄悄落泪", "情绪释放。", { happiness: 2 }),
				c("喝到微醺", "热闹但失控。", {
					luck: 1,
					happiness: 1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "middle-crisis",
			stages: ["middle"],
			title: "项目危机",
			text: t("一个失误，牵动很多人的饭碗。"),
			tags: ["work", "risk"],
			baseWeight: 8,
			choices: [
				c("连夜修复", "能力被看见。", {
					intelligence: 2,
					physique: -1
				}, { addFlags: ["workhorse"] }),
				c("找人协作", "团队更强。", {
					happiness: 1,
					luck: 2
				}, { addFlags: ["leader"] }),
				c("先保底方案", "风险被压住。", {
					intelligence: 1,
					luck: 1
				})
			]
		},
		{
			id: "middle-nightschool",
			stages: ["middle"],
			title: "报名夜校",
			text: t("白天属于工作，夜晚终于可以学点真正想学的。"),
			tags: ["study"],
			baseWeight: 7,
			choices: [
				c("认真上课", "智力继续涨。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["bookish"] }),
				c("挑感兴趣的课", "幸福上升。", {
					happiness: 2,
					appearance: 1
				}),
				c("三天打鱼", "拖延很轻松。", {
					luck: 1,
					happiness: -1
				})
			]
		},
		{
			id: "middle-trip",
			stages: ["middle"],
			title: "家庭旅行",
			text: t("把日常放下几天，关系会松一点。"),
			tags: ["family", "happiness"],
			baseWeight: 7,
			choices: [
				c("做攻略", "秩序感很强。", {
					intelligence: 1,
					happiness: 1
				}),
				c("一路随缘", "运气开始说话。", {
					luck: 2,
					happiness: 1
				}),
				c("负责拍照", "留下很多记忆。", {
					appearance: 1,
					happiness: 2
				})
			]
		},
		{
			id: "middle-parents",
			stages: ["middle"],
			title: "父母体检",
			text: t("你发现自己也开始替更老的人查看报告。"),
			tags: ["family", "warm"],
			baseWeight: 8,
			choices: [
				c("陪他们复查", "安心比效率重要。", {
					happiness: 2,
					physique: 1
				}, { addFlags: ["warm"] }),
				c("研究资料", "把慌张变成方案。", {
					intelligence: 2,
					luck: 1
				}),
				c("请护工帮忙", "学会分配责任。", {
					luck: 2,
					happiness: 1
				}, { addFlags: ["leader"] })
			]
		},
		{
			id: "middle-community",
			stages: ["middle"],
			title: "社区议事",
			text: t("邻里之间的小事，认真起来也像一场治理实验。"),
			tags: ["social", "work"],
			baseWeight: 6,
			choices: [
				c("主持会议", "秩序被你拉回来。", {
					appearance: 1,
					intelligence: 1
				}, { addFlags: ["leader"] }),
				c("协调矛盾", "火气慢慢降温。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("保持旁观", "少惹麻烦。", {
					intelligence: 1,
					happiness: -1
				})
			]
		},
		{
			id: "elder-retire",
			stages: ["elder"],
			title: "退休慢跑",
			text: t("速度不再重要，呼吸变成了奖励。"),
			tags: ["physique", "happiness"],
			baseWeight: 8,
			choices: [
				c("坚持晨跑", "体魄延缓衰减。", {
					physique: 2,
					happiness: 1
				}),
				c("散步就好", "轻松也算运动。", {
					happiness: 2,
					luck: 1
				}),
				c("和朋友结伴", "陪伴更重要。", {
					happiness: 2,
					appearance: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "elder-grandkids",
			stages: ["elder"],
			title: "孙辈来访",
			text: t("有人把你的故事当成传说来听。"),
			tags: ["family", "happiness"],
			baseWeight: 8,
			choices: [
				c("讲旧事", "记忆值钱。", {
					happiness: 2,
					intelligence: 1
				}),
				c("教点小技巧", "经验传下去了。", {
					intelligence: 1,
					happiness: 2
				}),
				c("塞零花钱", "幸福很直白。", {
					luck: 1,
					happiness: 2
				})
			]
		},
		{
			id: "elder-dance",
			stages: ["elder"],
			title: "广场舞领舞",
			text: t("你站到队伍最前面，节奏感又回来了。"),
			tags: ["social", "physique"],
			baseWeight: 7,
			choices: [
				c("带节奏", "存在感很足。", {
					appearance: 1,
					happiness: 2
				}),
				c("跟着学", "身体在动。", {
					physique: 1,
					happiness: 1
				}),
				c("拉更多人来", "社交场扩大。", {
					luck: 1,
					happiness: 2
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "elder-friend",
			stages: ["elder"],
			title: "旧友重逢",
			text: t("一张皱巴巴的脸，居然把很多年都折叠回来了。"),
			tags: ["social", "happiness"],
			baseWeight: 7,
			choices: [
				c("紧紧拥抱", "情绪拉满。", { happiness: 3 }),
				c("交换近况", "更像成年人。", {
					intelligence: 1,
					happiness: 1
				}),
				c("一起沉默", "不用解释。", {
					luck: 1,
					happiness: 1
				})
			]
		},
		{
			id: "elder-health",
			stages: ["elder"],
			title: "健康警报",
			text: t("身体在用一种更安静的方式提醒你。"),
			tags: ["physique"],
			baseWeight: 9,
			choices: [
				c("认真治疗", "状态回稳。", {
					physique: 2,
					luck: 1
				}),
				c("调整作息", "慢慢修复。", {
					physique: 1,
					happiness: 1
				}),
				c("还是硬撑", "危险信号更明显。", {
					physique: -2,
					happiness: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "elder-memoir",
			stages: ["elder"],
			title: "回忆录",
			text: t("你开始想把自己活过的东西留下来。"),
			tags: ["study", "happiness"],
			baseWeight: 6,
			choices: [
				c("写下来", "智力和幸福都沉淀了。", {
					intelligence: 2,
					happiness: 1
				}),
				c("录成音频", "声音还在。", {
					appearance: 1,
					happiness: 1
				}),
				c("整理照片", "回忆变得清晰。", {
					luck: 1,
					happiness: 2
				})
			]
		},
		{
			id: "elder-volunteer",
			stages: ["elder"],
			title: "银发志愿队",
			text: t("你把空出来的时间，分给了更需要的人。"),
			tags: ["warm", "social"],
			baseWeight: 7,
			choices: [
				c("整理物资", "手脚还利索。", {
					physique: 1,
					happiness: 2
				}, { addFlags: ["warm"] }),
				c("教老人用手机", "经验派上新用场。", {
					intelligence: 1,
					happiness: 2
				}),
				c("组织排班", "队伍有了主心骨。", {
					luck: 1,
					happiness: 1
				}, { addFlags: ["leader"] })
			]
		},
		{
			id: "elder-lost-way",
			stages: ["elder"],
			title: "迷路黄昏",
			text: t("熟悉的街口突然变陌生，你慢慢停下脚步。"),
			tags: ["risk", "family"],
			baseWeight: 6,
			choices: [
				c("给家人定位", "承认需要帮助。", {
					happiness: 1,
					luck: 2
				}, { addFlags: ["warm"] }),
				c("按记忆走回去", "老经验还管用。", {
					intelligence: 1,
					luck: 1
				}),
				c("硬撑着乱找", "不服老也有代价。", {
					physique: -1,
					happiness: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "elder-farewell",
			stages: ["elder"],
			title: "告别时刻",
			text: t("你知道终点已经在附近，但不再慌张。"),
			tags: ["happiness"],
			baseWeight: 5,
			choices: [
				c("平静接受", "很完整。", {
					happiness: 2,
					luck: 1
				}),
				c("再看一眼世界", "多记住一点光。", {
					appearance: 1,
					happiness: 1
				}),
				c("把笑留下", "最后还是笑着。", { happiness: 3 }, { addFlags: ["warm"] })
			]
		},
		{
			id: "child-shadow-puppet",
			stages: ["childhood"],
			rarity: "rare",
			title: "影子剧场",
			titleEn: "Shadow Puppet Theater",
			text: t("停电的夜里，你用手影把墙壁变成舞台。"),
			textEn: "During a power outage, your hand shadows turn the wall into a stage.",
			tags: ["art", "family"],
			baseWeight: 5,
			unique: true,
			choices: [
				c("编完整故事", "想象力有了结构。", {
					intelligence: 2,
					appearance: 1
				}, { addFlags: ["creative"] }),
				c("逗家人笑", "屋子重新亮起来。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("偷偷练到深夜", "沉迷会消耗体力。", {
					appearance: 2,
					physique: -1
				}, { addFlags: ["creative"] })
			]
		},
		{
			id: "child-science-fair",
			stages: ["childhood"],
			rarity: "rare",
			title: "科学小展台",
			titleEn: "Little Science Booth",
			text: t("你把纸板、灯泡和电池拼成一个歪歪扭扭的小装置。"),
			textEn: "You build a crooked device from cardboard, bulbs, and batteries.",
			tags: ["study", "luck"],
			baseWeight: 5,
			choices: [
				c("认真讲解", "表达和理解一起提升。", {
					intelligence: 2,
					appearance: 1
				}),
				c("现场改进", "手忙脚乱但有效。", {
					intelligence: 1,
					luck: 2
				}),
				c("让同学试玩", "热闹比奖状更开心。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "child-neighbor-grandma",
			stages: ["childhood"],
			title: "邻居奶奶的饭盒",
			titleEn: "Neighbor Grandma's Lunchbox",
			text: t("放学路上，邻居奶奶把热饭盒塞进你手里。"),
			textEn: "On the way home from school, the neighbor grandma presses a warm lunchbox into your hands.",
			tags: ["warm", "family"],
			baseWeight: 6,
			choices: [
				c("认真道谢", "被照顾的感觉很稳。", { happiness: 2 }, { addFlags: ["warm"] }),
				c("帮她提菜", "小身体也能帮忙。", {
					physique: 1,
					happiness: 1
				}),
				c("回赠画作", "笨拙但真诚。", {
					appearance: 1,
					happiness: 1
				}, { addFlags: ["creative"] })
			]
		},
		{
			id: "child-treehouse",
			stages: ["childhood"],
			title: "树上秘密基地",
			titleEn: "Treehouse Hideout",
			text: t("几块木板、一截绳子，拼出属于你们的高处王国。"),
			textEn: "A few boards and a rope become your high little kingdom.",
			tags: ["sport", "social"],
			baseWeight: 6,
			choices: [
				c("负责搭建", "身体和手艺都被训练。", {
					physique: 2,
					intelligence: 1
				}),
				c("制定规则", "小队伍有了秩序。", {
					intelligence: 1,
					luck: 1
				}, { addFlags: ["leader"] }),
				c("邀请新朋友", "基地变得更热闹。", { happiness: 2 }, { addFlags: ["social"] })
			]
		},
		{
			id: "child-lost-ticket",
			stages: ["childhood"],
			title: "丢失的电影票",
			titleEn: "Lost Movie Ticket",
			text: t("口袋里的电影票不见了，期待忽然悬在半空。"),
			textEn: "The movie ticket in your pocket disappears, leaving expectation hanging in the air.",
			tags: ["luck", "family"],
			baseWeight: 6,
			choices: [
				c("沿路寻找", "耐心换来机会。", {
					luck: 2,
					intelligence: 1
				}),
				c("坦白告诉家人", "失望没有变成责备。", {
					happiness: 1,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("假装没事", "心情偷偷变差。", {
					intelligence: 1,
					happiness: -1
				}, { addFlags: ["avoid"] })
			]
		},
		{
			id: "child-comet-wish",
			stages: ["childhood"],
			rarity: "legendary",
			title: "彗星许愿",
			titleEn: "Comet Wish",
			text: t("深夜的天空划过长尾光，你觉得它像是专门路过你窗前。"),
			textEn: "A long-tailed light crosses the night sky, as if passing your window on purpose.",
			tags: ["luck", "happiness"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("许下远大愿望", "某种勇气被点亮。", {
					luck: 4,
					happiness: 2
				}, { addFlags: ["comet-wish"] }),
				c("许愿家人平安", "温柔留在心里。", {
					happiness: 3,
					physique: 1
				}, { addFlags: ["warm"] }),
				c("把它画下来", "一瞬间变成长期记忆。", {
					appearance: 2,
					intelligence: 2
				}, { addFlags: ["creative"] })
			]
		},
		{
			id: "teen-debate-final",
			stages: ["teen"],
			title: "辩论赛决赛",
			titleEn: "Debate Final",
			text: t("聚光灯下面，每句话都像一颗需要精确落点的棋子。"),
			textEn: "Under the spotlight, every sentence feels like a chess piece needing an exact landing.",
			tags: ["study", "social"],
			baseWeight: 6,
			choices: [
				c("正面强攻", "逻辑很锋利。", {
					intelligence: 2,
					appearance: 1
				}),
				c("临场反问", "气势突然起来。", {
					luck: 2,
					appearance: 1
				}),
				c("赛后复盘", "赢输都变成经验。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["bookish"] })
			]
		},
		{
			id: "teen-secret-club",
			stages: ["teen"],
			rarity: "rare",
			title: "秘密社团",
			titleEn: "Secret Club",
			text: t("几个人在旧教室里交换暗号，像在认真排练青春。"),
			textEn: "A few people exchange passwords in an old classroom, seriously rehearsing youth.",
			tags: ["social", "risk"],
			baseWeight: 5,
			unique: true,
			choices: [
				c("加入策划", "组织能力冒头。", {
					intelligence: 1,
					luck: 2
				}, { addFlags: ["leader"] }),
				c("负责海报", "审美被看见。", {
					appearance: 2,
					happiness: 1
				}, { addFlags: ["creative"] }),
				c("保持距离", "好奇被克制住。", {
					intelligence: 1,
					happiness: -1
				})
			]
		},
		{
			id: "teen-dream-college",
			stages: ["teen"],
			title: "梦校宣传册",
			titleEn: "Dream School Brochure",
			text: t("薄薄几页纸，把未来描得又近又远。"),
			textEn: "A few thin pages make the future feel both near and far.",
			tags: ["study", "happiness"],
			baseWeight: 7,
			choices: [
				c("贴在书桌前", "目标开始发力。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["bookish"] }),
				c("拆成计划表", "野心变得具体。", {
					intelligence: 2,
					luck: 1
				}),
				c("先幻想一天", "快乐来得很快。", {
					happiness: 2,
					appearance: 1
				})
			]
		},
		{
			id: "teen-street-performance",
			stages: ["teen"],
			title: "街头临演",
			titleEn: "Street Performance",
			text: t("商场门口的临时舞台缺一个人，你被推了上去。"),
			textEn: "A temporary stage outside the mall is missing one person, and you are pushed onto it.",
			tags: ["art", "social"],
			baseWeight: 6,
			choices: [
				c("硬着头皮演", "羞耻过去就是成长。", {
					appearance: 2,
					happiness: 1
				}),
				c("带大家互动", "气氛被你点燃。", {
					luck: 2,
					happiness: 1
				}, { addFlags: ["social"] }),
				c("退到幕后", "安全但遗憾。", {
					intelligence: 1,
					happiness: -1
				})
			]
		},
		{
			id: "teen-code-night",
			stages: ["teen"],
			rarity: "epic",
			title: "通宵写代码",
			titleEn: "Coding Through the Night",
			text: t("你第一次让屏幕里的字符真的听懂了你的意思。"),
			textEn: "For the first time, the characters on screen truly understand what you mean.",
			tags: ["study", "work"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("继续优化", "脑子被点亮。", {
					intelligence: 3,
					happiness: 1
				}, { addFlags: ["bookish"] }),
				c("发给朋友试玩", "反馈很真实。", {
					luck: 2,
					happiness: 2
				}, { addFlags: ["social"] }),
				c("熬到天亮", "成就感和疲惫一起到来。", {
					intelligence: 2,
					physique: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "teen-rescue-rain",
			stages: ["teen"],
			rarity: "rare",
			title: "暴雨救场",
			titleEn: "Rainstorm Rescue",
			text: t("突来的暴雨困住了许多人，你刚好带着多余雨具。"),
			textEn: "A sudden storm traps many people, and you happen to have spare rain gear.",
			tags: ["warm", "luck"],
			baseWeight: 5,
			choices: [
				c("分给陌生人", "善意被传开。", {
					happiness: 2,
					luck: 2
				}, { addFlags: ["warm"] }),
				c("护送同学回家", "关系更近。", {
					happiness: 2,
					physique: 1
				}, { addFlags: ["social"] }),
				c("自己先冲回去", "虽然狼狈但够快。", {
					physique: 1,
					luck: 1
				})
			]
		},
		{
			id: "young-viral-post",
			stages: ["young"],
			rarity: "epic",
			title: "帖子爆火",
			titleEn: "Viral Post",
			text: t("你随手写下的一段话，被陌生人转发到很远的地方。"),
			textEn: "A casual paragraph you write gets shared far beyond people you know.",
			tags: ["art", "social"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("继续输出", "表达欲被奖励。", {
					appearance: 2,
					happiness: 2
				}, { addFlags: ["creative"] }),
				c("谨慎回应", "流量没有冲昏头。", {
					intelligence: 2,
					luck: 1
				}),
				c("接下邀约", "机会伴随风险。", {
					luck: 3,
					happiness: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "young-lottery-ticket",
			stages: ["young"],
			rarity: "legendary",
			title: "中奖彩票",
			titleEn: "Winning Ticket",
			text: t("便利店老板反复核对号码，然后抬头看了你很久。"),
			textEn: "The convenience store owner checks the numbers again and again, then looks up at you for a long time.",
			tags: ["luck", "risk"],
			baseWeight: 3,
			unique: true,
			choices: [
				c("低调存下", "好运被稳稳接住。", {
					luck: 5,
					intelligence: 2
				}, { addFlags: ["lucky"] }),
				c("带家人旅行", "钱变成很亮的回忆。", {
					happiness: 4,
					luck: 2
				}, { addFlags: ["warm"] }),
				c("立刻投资梦想", "命运被推上高速。", {
					luck: 4,
					happiness: 2,
					physique: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "young-research-breakthrough",
			stages: ["young"],
			rarity: "epic",
			title: "研究突破",
			titleEn: "Research Breakthrough",
			text: t("你盯着数据看了很久，突然发现了那个一直藏着的规律。"),
			textEn: "You stare at the data for a long time and suddenly find the pattern hiding inside.",
			tags: ["study", "work"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("写成论文", "成果被固定下来。", {
					intelligence: 3,
					luck: 1
				}, { addFlags: ["bookish"] }),
				c("公开分享", "影响力扩散。", {
					appearance: 1,
					happiness: 2
				}, { addFlags: ["social"] }),
				c("继续深挖", "专注消耗身体。", {
					intelligence: 3,
					physique: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "young-mentor",
			stages: ["young"],
			title: "贵人点拨",
			titleEn: "Timely Mentor",
			text: t("一次普通的谈话里，有人帮你把路标擦亮。"),
			textEn: "In an ordinary conversation, someone helps clean the signposts on your road.",
			tags: ["work", "luck"],
			baseWeight: 6,
			choices: [
				c("认真请教", "经验少走弯路。", {
					intelligence: 2,
					luck: 1
				}),
				c("立刻执行", "机会被抓住。", {
					luck: 2,
					physique: 1
				}),
				c("保持联系", "人脉慢慢成形。", {
					happiness: 1,
					luck: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "young-marathon",
			stages: ["young"],
			title: "城市马拉松",
			titleEn: "City Marathon",
			text: t("你在人群里向前跑，耳边只剩心跳和脚步。"),
			textEn: "You run forward in the crowd, hearing only heartbeat and footsteps.",
			tags: ["sport", "physique"],
			baseWeight: 6,
			choices: [
				c("跑完全程", "身体记住了坚持。", {
					physique: 3,
					happiness: 1
				}),
				c("按节奏慢跑", "不逞强也很棒。", {
					physique: 2,
					intelligence: 1
				}),
				c("陪朋友冲线", "胜负之外还有陪伴。", {
					happiness: 2,
					physique: 1
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "young-broken-heart",
			stages: ["young"],
			title: "失恋长夜",
			titleEn: "Long Night After Love",
			text: t("消息停在屏幕上，夜晚突然变得很长。"),
			textEn: "A message stops on the screen, and the night suddenly becomes very long.",
			tags: ["happiness", "social"],
			baseWeight: 7,
			choices: [
				c("好好哭一场", "情绪慢慢流走。", {
					happiness: 1,
					intelligence: 1
				}),
				c("找朋友喝茶", "有人接住你。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["social"] }),
				c("投入工作", "忙碌遮住疼痛。", {
					intelligence: 2,
					happiness: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "young-housewarming",
			stages: ["young"],
			title: "新家第一盏灯",
			titleEn: "First Light at Home",
			text: t("房间还空着，但灯亮起来的时候，你觉得自己有了落点。"),
			textEn: "The room is still empty, but when the light turns on, you feel you have landed somewhere.",
			tags: ["family", "happiness"],
			baseWeight: 6,
			choices: [
				c("慢慢布置", "生活感增加。", {
					happiness: 2,
					appearance: 1
				}),
				c("请朋友来坐", "屋子有了声音。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["social"] }),
				c("先算预算", "稳住长期生活。", { intelligence: 2 })
			]
		},
		{
			id: "young-overseas-offer",
			stages: ["young"],
			rarity: "rare",
			title: "海外邀约",
			titleEn: "Overseas Offer",
			text: t("一封邮件把你和一座陌生城市连了起来。"),
			textEn: "One email connects you to a city you do not know.",
			tags: ["work", "risk"],
			baseWeight: 5,
			unique: true,
			choices: [
				c("接受邀约", "视野被拉开。", {
					intelligence: 2,
					luck: 2
				}),
				c("谨慎谈条件", "成熟带来余地。", {
					intelligence: 1,
					happiness: 1,
					luck: 1
				}),
				c("留在原地", "稳定也有价值。", {
					happiness: 2,
					physique: 1
				})
			]
		},
		{
			id: "middle-book-published",
			stages: ["middle"],
			rarity: "epic",
			title: "作品出版",
			titleEn: "Book Published",
			text: t("你把多年积累交给印刷机，纸张带着新书的气味回来。"),
			textEn: "You hand years of accumulation to the printing press, and the pages return smelling new.",
			tags: ["art", "study"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("办分享会", "被理解是很大的奖赏。", {
					appearance: 2,
					happiness: 2
				}, { addFlags: ["creative"] }),
				c("继续写下一本", "热情没有冷掉。", {
					intelligence: 2,
					happiness: 1
				}),
				c("送给旧友", "时间有了回声。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["warm"] })
			]
		},
		{
			id: "middle-old-letter",
			stages: ["middle"],
			rarity: "rare",
			title: "旧信重读",
			titleEn: "Reading an Old Letter",
			text: t("你在抽屉深处找到一封旧信，纸边已经发黄。"),
			textEn: "Deep in a drawer, you find an old letter with yellowed edges.",
			tags: ["happiness", "family"],
			baseWeight: 5,
			unique: true,
			choices: [
				c("回信给过去", "心里某处被整理好。", {
					happiness: 2,
					intelligence: 1
				}),
				c("拍照保存", "记忆多一层备份。", {
					luck: 1,
					happiness: 1
				}),
				c("联系写信人", "旧关系重新亮起。", {
					happiness: 2,
					luck: 2
				}, { addFlags: ["social"] })
			]
		},
		{
			id: "middle-career-award",
			stages: ["middle"],
			rarity: "epic",
			title: "职业奖章",
			titleEn: "Career Medal",
			text: t("台上念到你的名字时，你突然想起很多没人看见的夜晚。"),
			textEn: "When your name is read on stage, you suddenly remember many unseen nights.",
			tags: ["work", "social"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("上台致谢", "光照到你身上。", {
					appearance: 2,
					happiness: 2
				}),
				c("感谢团队", "荣誉分给更多人。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["leader"] }),
				c("低调收下", "心里很稳。", {
					intelligence: 1,
					happiness: 2
				})
			]
		},
		{
			id: "middle-market-crash",
			stages: ["middle"],
			rarity: "rare",
			title: "市场骤冷",
			titleEn: "Market Freeze",
			text: t("消息一条接一条跳出来，很多计划突然需要重算。"),
			textEn: "Messages pop up one after another, and many plans suddenly need recalculation.",
			tags: ["work", "risk"],
			baseWeight: 5,
			choices: [
				c("削减开支", "先把船稳住。", {
					intelligence: 2,
					luck: 1
				}),
				c("寻找新路", "压力里也有机会。", {
					luck: 2,
					happiness: 1
				}),
				c("硬撑原计划", "消耗很明显。", {
					physique: -1,
					luck: 1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "middle-second-spring",
			stages: ["middle"],
			title: "第二次心动",
			titleEn: "Second Spring",
			text: t("年纪并没有把心动关掉，只是让它来得更安静。"),
			textEn: "Age has not turned off affection; it only makes it arrive more quietly.",
			tags: ["happiness", "social"],
			baseWeight: 6,
			choices: [
				c("认真靠近", "温柔重新生长。", { happiness: 3 }, { addFlags: ["romance"] }),
				c("保持分寸", "珍惜也克制。", {
					intelligence: 1,
					happiness: 1
				}),
				c("写下感受", "情绪有了出口。", {
					appearance: 1,
					happiness: 2
				}, { addFlags: ["creative"] })
			]
		},
		{
			id: "middle-quiet-surgery",
			stages: ["middle"],
			title: "小手术",
			titleEn: "Minor Surgery",
			text: t("病房窗外很亮，你第一次认真地给自己按下暂停。"),
			textEn: "The hospital window is bright, and you seriously press pause for yourself for the first time.",
			tags: ["physique", "family"],
			baseWeight: 7,
			choices: [
				c("配合恢复", "身体慢慢回到正轨。", {
					physique: 2,
					happiness: 1
				}),
				c("让家人陪护", "被照顾不是软弱。", {
					happiness: 2,
					physique: 1
				}, { addFlags: ["warm"] }),
				c("急着回岗位", "恢复被打断。", {
					intelligence: 1,
					physique: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "middle-mentor-young",
			stages: ["middle"],
			title: "带新人",
			titleEn: "Mentoring a Newcomer",
			text: t("年轻人的问题很多，你发现自己也有答案了。"),
			textEn: "The younger person has many questions, and you discover that you now have answers.",
			tags: ["work", "warm"],
			baseWeight: 7,
			choices: [
				c("耐心讲清", "经验被传下去。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["warm"] }),
				c("放手让他试", "信任会长出能力。", {
					luck: 2,
					happiness: 1
				}, { addFlags: ["leader"] }),
				c("直接替他做", "效率高但很累。", {
					intelligence: 1,
					physique: -1
				})
			]
		},
		{
			id: "elder-aurora-trip",
			stages: ["elder"],
			rarity: "legendary",
			title: "极光之旅",
			titleEn: "Aurora Journey",
			text: t("雪地尽头，绿色光幕在天空缓慢展开，像一生终于翻到彩页。"),
			textEn: "At the end of the snowfield, a green curtain of light slowly opens across the sky.",
			tags: ["luck", "happiness"],
			baseWeight: 3,
			unique: true,
			choices: [
				c("静静看完", "平静抵达很深的地方。", {
					happiness: 4,
					luck: 2
				}),
				c("拍给家人", "奇迹被分享出去。", {
					happiness: 3,
					appearance: 2
				}, { addFlags: ["warm"] }),
				c("许下最后心愿", "好运像雪一样落下。", {
					luck: 5,
					happiness: 1
				}, { addFlags: ["aurora-wish"] })
			]
		},
		{
			id: "elder-garden-harvest",
			stages: ["elder"],
			title: "小院丰收",
			titleEn: "Garden Harvest",
			text: t("你种下的东西终于挤满篮子，泥土味里带着甜。"),
			textEn: "What you planted finally fills the basket, and the smell of soil carries sweetness.",
			tags: ["physique", "happiness"],
			baseWeight: 7,
			choices: [
				c("分给邻居", "收获变成关系。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("慢慢腌起来", "日子被保存。", {
					intelligence: 1,
					happiness: 2
				}),
				c("继续翻土", "身体还愿意动。", {
					physique: 2,
					happiness: 1
				})
			]
		},
		{
			id: "elder-final-class",
			stages: ["elder"],
			rarity: "rare",
			title: "最后一课",
			titleEn: "Final Class",
			text: t("你被邀请回去讲一堂课，台下坐着比你年轻很多的人。"),
			textEn: "You are invited back to teach a class, facing people much younger than you.",
			tags: ["study", "social"],
			baseWeight: 5,
			unique: true,
			choices: [
				c("讲真实经历", "经验比道理更有力。", {
					intelligence: 2,
					happiness: 2
				}),
				c("回答提问", "思维仍然清楚。", {
					intelligence: 2,
					luck: 1
				}),
				c("留下联系方式", "连接没有中断。", { happiness: 2 }, { addFlags: ["social"] })
			]
		},
		{
			id: "elder-antique-discovery",
			stages: ["elder"],
			rarity: "epic",
			title: "旧物鉴定",
			titleEn: "Old Object Appraisal",
			text: t("一件家里放了多年的旧物，被鉴定师看得很认真。"),
			textEn: "An old object kept at home for years is studied very carefully by an appraiser.",
			tags: ["luck", "family"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("留给后人", "价值变成传承。", {
					happiness: 3,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("捐给展馆", "故事被更多人看见。", {
					appearance: 1,
					happiness: 2
				}),
				c("卖掉改善生活", "现实也需要照顾。", {
					luck: 3,
					happiness: 1
				})
			]
		},
		{
			id: "elder-pacemaker",
			stages: ["elder"],
			title: "心跳仪器",
			titleEn: "Heartbeat Device",
			text: t("小小的机器接管一部分节奏，你重新学习信任身体。"),
			textEn: "A small machine takes over part of the rhythm, and you relearn trust in your body.",
			tags: ["physique", "family"],
			baseWeight: 7,
			choices: [
				c("遵医嘱恢复", "节奏慢慢稳定。", {
					physique: 2,
					luck: 1
				}),
				c("记录每天状态", "谨慎带来安全感。", {
					intelligence: 2,
					physique: 1
				}),
				c("怕麻烦少复查", "风险藏在省事里。", {
					happiness: -1,
					luck: 1
				})
			]
		},
		{
			id: "elder-heritage-foundation",
			stages: ["elder"],
			rarity: "epic",
			title: "设立小基金",
			titleEn: "Small Legacy Fund",
			text: t("你把一部分积蓄交给未来，指定它去帮助更年轻的人。"),
			textEn: "You give part of your savings to the future and ask it to help younger people.",
			tags: ["warm", "social"],
			baseWeight: 4,
			unique: true,
			choices: [
				c("资助学生", "希望被传递。", {
					happiness: 3,
					intelligence: 1
				}, { addFlags: ["warm"] }),
				c("支持社区", "身边变得更好。", {
					happiness: 2,
					luck: 2
				}, { addFlags: ["leader"] }),
				c("低调匿名", "不被看见也很满足。", {
					happiness: 3,
					luck: 1
				})
			]
		},
		{
			id: "young-office-crush",
			stages: ["young"],
			title: "电梯里的心跳",
			titleEn: "Heartbeat in the Elevator",
			text: t("早高峰的电梯里，你和那个熟悉的同事同时按向同一层。"),
			textEn: "In the morning elevator, you and that familiar coworker press the same floor button.",
			tags: [
				"work",
				"social",
				"happiness"
			],
			baseWeight: 7,
			choices: [
				c("主动寒暄", "关系有了开口。", {
					happiness: 2,
					appearance: 1
				}, { addFlags: ["romance"] }),
				c("只点头微笑", "克制得体。", {
					intelligence: 1,
					happiness: 1
				}),
				c("假装看手机", "心跳被藏住了。", {
					luck: 1,
					happiness: -1
				}, { addFlags: ["avoid"] })
			]
		},
		{
			id: "young-deadline-date",
			stages: ["young"],
			title: "约会撞上截止日",
			titleEn: "Deadline Date Clash",
			text: t("项目截止日和重要约会挤在同一个晚上。"),
			textEn: "A project deadline and an important date land on the same night.",
			tags: [
				"work",
				"happiness",
				"risk"
			],
			baseWeight: 7,
			choices: [
				c("先交付再赴约", "累但稳。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["workhorse"] }),
				c("坦白改期", "诚实保住信任。", {
					happiness: 2,
					luck: 1
				}),
				c("两边硬赶", "刺激但狼狈。", {
					luck: 2,
					physique: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "young-client-dinner",
			stages: ["young"],
			title: "客户饭局遇前任",
			titleEn: "Ex at the Client Dinner",
			text: t("饭局刚坐下，你发现对面客户团队里有曾经很熟的人。"),
			textEn: "As dinner begins, you notice someone once close sitting with the client team.",
			tags: [
				"work",
				"social",
				"happiness"
			],
			baseWeight: 6,
			choices: [
				c("公事公办", "成熟压住尴尬。", {
					intelligence: 2,
					luck: 1
				}),
				c("会后单聊", "旧情绪被轻轻打开。", {
					happiness: 2,
					appearance: 1
				}, { addFlags: ["romance"] }),
				c("借故早退", "局面稳住，心情乱了。", {
					luck: 1,
					happiness: -1
				}, { addFlags: ["avoid"] })
			]
		},
		{
			id: "young-shared-umbrella",
			stages: ["young"],
			title: "加班后的同伞",
			titleEn: "One Umbrella After Overtime",
			text: t("公司楼下暴雨如注，只剩一把伞和一段不长不短的路。"),
			textEn: "Rain pours outside the office, leaving one umbrella and a walk of awkward length.",
			tags: [
				"work",
				"happiness",
				"warm"
			],
			baseWeight: 7,
			choices: [
				c("一起撑伞", "距离突然变近。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["romance"] }),
				c("把伞让出", "体面又温柔。", {
					happiness: 1,
					appearance: 1
				}, { addFlags: ["warm"] }),
				c("冲进雨里", "狼狈但潇洒。", {
					physique: 1,
					luck: 1
				})
			]
		},
		{
			id: "young-promotion-or-love",
			stages: ["young"],
			rarity: "legendary",
			title: "升职与告白",
			titleEn: "Promotion and Confession",
			text: t("同一天，你拿到关键晋升机会，也收到一封需要立刻回应的告白。"),
			textEn: "On the same day, you receive a major promotion chance and a confession that needs an answer now.",
			tags: [
				"work",
				"happiness",
				"risk"
			],
			baseWeight: 3,
			unique: true,
			choices: [
				c("两件事都认真接住", "人生突然加速。", {
					luck: 4,
					happiness: 3,
					physique: -1
				}, { addFlags: ["romance", "leader"] }),
				c("先守住事业", "野心赢下这一回合。", {
					intelligence: 3,
					luck: 2
				}, { addFlags: ["workhorse"] }),
				c("奔向那个人", "心动压过所有计算。", {
					happiness: 5,
					appearance: 1
				}, { addFlags: ["romance"] })
			]
		},
		{
			id: "young-secret-office-romance",
			stages: ["young"],
			rarity: "rare",
			title: "办公室秘密恋情",
			titleEn: "Secret Office Romance",
			text: t("你们把暧昧藏在会议纪要和咖啡杯之间。"),
			textEn: "You hide affection between meeting notes and coffee cups.",
			tags: [
				"work",
				"social",
				"risk"
			],
			baseWeight: 5,
			unique: true,
			choices: [
				c("保持低调", "甜蜜被小心保存。", {
					happiness: 2,
					intelligence: 1
				}, { addFlags: ["romance"] }),
				c("公开关系", "压力和祝福一起到来。", {
					happiness: 3,
					luck: 1
				}),
				c("暂停靠近", "理性有点疼。", {
					intelligence: 2,
					happiness: -1
				})
			]
		},
		{
			id: "young-startup-couple",
			stages: ["young"],
			title: "情侣创业",
			titleEn: "Startup Couple",
			text: t("你们把恋爱和商业计划写进同一个白板。"),
			textEn: "You write love and business plans on the same whiteboard.",
			tags: [
				"work",
				"happiness",
				"risk"
			],
			baseWeight: 6,
			choices: [
				c("明确分工", "感情和项目都更稳。", {
					intelligence: 2,
					happiness: 1
				}, { addFlags: ["leader"] }),
				c("凭热情猛冲", "火很旺，也很耗。", {
					luck: 2,
					happiness: 2,
					physique: -1
				}, { addFlags: ["reckless"] }),
				c("只保留副业", "慢一点更长久。", {
					happiness: 1,
					intelligence: 1
				})
			]
		},
		{
			id: "young-transfer-lover",
			stages: ["young"],
			title: "异地调令",
			titleEn: "Transfer Order",
			text: t("一纸调令把职业上升和远距离恋爱绑在一起。"),
			textEn: "One transfer order ties career growth to a long-distance relationship.",
			tags: [
				"work",
				"happiness",
				"risk"
			],
			baseWeight: 7,
			choices: [
				c("接受调令", "视野变宽，思念变长。", {
					luck: 2,
					intelligence: 1,
					happiness: -1
				}),
				c("申请留下", "你选择守住眼前人。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["romance"] }),
				c("约定半年后再谈", "给未来留余地。", {
					intelligence: 1,
					happiness: 1
				})
			]
		},
		{
			id: "young-interview-ring",
			stages: ["young"],
			title: "面试前的戒指",
			titleEn: "Ring Before the Interview",
			text: t("终面前十分钟，恋人发来一张戒指照片，问你喜不喜欢。"),
			textEn: "Ten minutes before the final interview, your partner sends a ring photo and asks if you like it.",
			tags: ["work", "happiness"],
			baseWeight: 6,
			choices: [
				c("笑着回复喜欢", "心里多了一层底气。", {
					happiness: 3,
					appearance: 1
				}, { addFlags: ["romance"] }),
				c("先专注面试", "把情绪按进正轨。", {
					intelligence: 2,
					luck: 1
				}),
				c("紧张到失语", "幸福也会扰乱发挥。", {
					happiness: 1,
					luck: -1
				})
			]
		},
		{
			id: "young-coworker-farewell",
			stages: ["young"],
			title: "离职告别酒",
			titleEn: "Farewell Drinks",
			text: t("那个你一直没说出口的人，今晚之后就要离开这座楼。"),
			textEn: "The person you never confessed to will leave this building after tonight.",
			tags: [
				"work",
				"social",
				"happiness"
			],
			baseWeight: 7,
			choices: [
				c("终于说出口", "遗憾被截住。", {
					happiness: 3,
					luck: 1
				}, { addFlags: ["romance"] }),
				c("只送上祝福", "温柔停在合适处。", {
					happiness: 1,
					intelligence: 1
				}),
				c("喝到失态", "真心露出来得太乱。", {
					happiness: 1,
					physique: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "middle-mortgage-storm",
			stages: ["middle"],
			title: "房贷风暴",
			titleEn: "Mortgage Storm",
			text: t("收入突然缩水，房贷扣款日却照常靠近。"),
			textEn: "Income suddenly shrinks, but the mortgage date keeps coming.",
			tags: [
				"family",
				"work",
				"risk"
			],
			baseWeight: 8,
			choices: [
				c("重新做预算", "日子先稳住。", {
					intelligence: 2,
					luck: 1
				}),
				c("和家人摊牌", "压力被一起扛。", {
					happiness: 2,
					physique: 1
				}, { addFlags: ["warm"] }),
				c("拆东墙补西墙", "喘口气但更危险。", {
					luck: 1,
					happiness: -1
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "middle-parent-dementia",
			stages: ["middle"],
			title: "父亲走失",
			titleEn: "Father Lost in the City",
			text: t("电话那头说父亲没按时回家，你突然听见自己的心往下沉。"),
			textEn: "The call says your father has not come home on time, and your heart drops.",
			tags: [
				"family",
				"risk",
				"warm"
			],
			baseWeight: 7,
			choices: [
				c("立刻报警寻找", "慌张变成行动。", {
					luck: 2,
					physique: 1
				}),
				c("发动亲友帮忙", "关系网接住危机。", {
					happiness: 1,
					luck: 2
				}, { addFlags: ["social"] }),
				c("自责到失眠", "爱变成了消耗。", {
					happiness: -1,
					physique: -1
				})
			]
		},
		{
			id: "middle-teen-rebellion",
			stages: ["middle"],
			title: "孩子夜不归宿",
			titleEn: "Child Out All Night",
			text: t("凌晨两点，孩子的房间空着，手机也无人接听。"),
			textEn: "At two in the morning, your child’s room is empty and the phone goes unanswered.",
			tags: ["family", "risk"],
			baseWeight: 8,
			choices: [
				c("冷静联系同学", "办法比怒火更有用。", {
					intelligence: 2,
					luck: 1
				}),
				c("出门寻找", "身体跟着心一起跑。", {
					physique: 1,
					happiness: 1
				}),
				c("回来后大吵", "恐惧变成伤人的话。", {
					happiness: -2,
					luck: 1
				})
			]
		},
		{
			id: "middle-marriage-freeze",
			stages: ["middle"],
			title: "婚姻冷战",
			titleEn: "Marriage Cold War",
			text: t("餐桌上只剩碗筷声，你们都知道问题不在今天。"),
			textEn: "Only dishes sound at the table, and both of you know today is not the real issue.",
			tags: ["family", "happiness"],
			baseWeight: 8,
			choices: [
				c("约一次认真谈话", "冰面开始松动。", {
					happiness: 2,
					intelligence: 1
				}),
				c("一起做家务", "先从小事修补。", {
					happiness: 1,
					physique: 1
				}, { addFlags: ["warm"] }),
				c("继续沉默", "安静会变硬。", {
					intelligence: 1,
					happiness: -2
				})
			]
		},
		{
			id: "middle-hospital-consent",
			stages: ["middle"],
			rarity: "legendary",
			title: "手术同意书",
			titleEn: "Surgery Consent Form",
			text: t("走廊灯白得刺眼，医生把手术同意书推到你面前。"),
			textEn: "The corridor lights are painfully white as the doctor slides a consent form toward you.",
			tags: [
				"family",
				"risk",
				"physique"
			],
			baseWeight: 3,
			unique: true,
			choices: [
				c("签字并守在门外", "害怕被你按成责任。", {
					happiness: 2,
					physique: 2,
					luck: 2
				}, { addFlags: ["warm"] }),
				c("马上找第二意见", "理性抢回一点主动。", {
					intelligence: 3,
					luck: 2
				}),
				c("崩溃后重新站起", "人生被迫长出硬骨头。", {
					physique: 3,
					happiness: -1,
					luck: 1
				})
			]
		},
		{
			id: "middle-family-business-debt",
			stages: ["middle"],
			title: "亲戚借债",
			titleEn: "Relative in Debt",
			text: t("多年没联系的亲戚忽然上门，开口就是一笔不小的钱。"),
			textEn: "A relative you barely contact arrives and asks for a large loan.",
			tags: [
				"family",
				"risk",
				"luck"
			],
			baseWeight: 6,
			choices: [
				c("只借能承受的数", "善意留在边界内。", {
					intelligence: 2,
					happiness: 1
				}),
				c("帮他找工作", "比给钱更费心。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("硬着头皮全借", "情面很贵。", {
					happiness: -1,
					luck: 2
				}, { addFlags: ["reckless"] })
			]
		},
		{
			id: "middle-school-fee",
			stages: ["middle"],
			title: "择校账单",
			titleEn: "School Choice Bill",
			text: t("一张学费清单摆在桌上，背后是全家的期待。"),
			textEn: "A tuition list sits on the table, carrying the whole family’s expectations.",
			tags: [
				"family",
				"study",
				"work"
			],
			baseWeight: 7,
			choices: [
				c("量力而行", "不让未来压垮现在。", {
					intelligence: 2,
					happiness: 1
				}),
				c("和孩子商量", "选择变成共同课题。", {
					happiness: 2,
					intelligence: 1
				}),
				c("咬牙加班", "账单被收入追赶。", {
					luck: 2,
					physique: -1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "middle-sibling-inheritance",
			stages: ["middle"],
			title: "遗产分配",
			titleEn: "Inheritance Split",
			text: t("亲情坐到同一张桌边，数字却把每个人照得很清楚。"),
			textEn: "Family sits at one table, while numbers reveal everyone clearly.",
			tags: ["family", "risk"],
			baseWeight: 6,
			choices: [
				c("按规则处理", "清楚减少怨气。", {
					intelligence: 2,
					luck: 1
				}),
				c("主动让一步", "关系比份额更重。", { happiness: 2 }, { addFlags: ["warm"] }),
				c("据理力争", "你守住底线。", {
					appearance: 1,
					luck: 2
				})
			]
		},
		{
			id: "middle-job-loss-at-home",
			stages: ["middle"],
			title: "失业后的晚饭",
			titleEn: "Dinner After Job Loss",
			text: t("你把裁员消息带回家，汤还热着，话却很难开口。"),
			textEn: "You bring news of layoffs home; the soup is warm, but words are hard.",
			tags: [
				"work",
				"family",
				"risk"
			],
			baseWeight: 8,
			choices: [
				c("直接说清楚", "家不是只接收好消息。", {
					happiness: 2,
					intelligence: 1
				}, { addFlags: ["warm"] }),
				c("先投简历", "行动压住恐慌。", {
					luck: 2,
					intelligence: 1
				}),
				c("瞒几天再说", "压力独自发酵。", {
					happiness: -1,
					luck: 1
				}, { addFlags: ["avoid"] })
			]
		},
		{
			id: "middle-caregiver-burnout",
			stages: ["middle"],
			title: "照护崩溃边缘",
			titleEn: "Caregiver Burnout",
			text: t("孩子、父母和工作同时喊你，你发现自己也快没电了。"),
			textEn: "Children, parents, and work all call for you, and you realize your own battery is nearly empty.",
			tags: [
				"family",
				"physique",
				"work"
			],
			baseWeight: 8,
			choices: [
				c("请求家人分担", "责任终于被拆开。", {
					happiness: 2,
					physique: 1
				}, { addFlags: ["warm"] }),
				c("请专业帮助", "效率救回一些生活。", {
					luck: 2,
					intelligence: 1
				}),
				c("继续硬扛", "你很强，也真的很累。", {
					physique: -2,
					luck: 1
				}, { addFlags: ["workhorse"] })
			]
		},
		{
			id: "elder-retirement-watch",
			stages: ["elder"],
			title: "退休纪念表",
			titleEn: "Retirement Watch",
			text: t("抽屉里的纪念表停在某个下午，你忽然想起最后一次打卡。"),
			textEn: "The commemorative watch in the drawer stops at an afternoon, and you remember your last clock-out.",
			tags: ["work", "happiness"],
			baseWeight: 7,
			choices: [
				c("重新上弦", "时间又轻轻走起来。", {
					happiness: 2,
					intelligence: 1
				}),
				c("讲给晚辈听", "旧工作变成故事。", { happiness: 2 }, { addFlags: ["warm"] }),
				c("放回抽屉", "有些阶段已经完成。", {
					intelligence: 1,
					happiness: 1
				})
			]
		},
		{
			id: "elder-old-badge",
			stages: ["elder"],
			title: "旧工牌",
			titleEn: "Old Work Badge",
			text: t("塑料壳已经发黄，照片里的你还带着年轻人的急切。"),
			textEn: "The plastic case has yellowed, and the photo still shows your younger urgency.",
			tags: ["work", "happiness"],
			baseWeight: 6,
			choices: [
				c("擦干净收好", "青春被认真对待。", { happiness: 2 }),
				c("翻出旧同事群", "名字一个个亮起。", {
					happiness: 2,
					luck: 1
				}, { addFlags: ["social"] }),
				c("笑自己当年", "轻松地和过去和解。", {
					intelligence: 1,
					happiness: 1
				})
			]
		},
		{
			id: "elder-company-reunion",
			stages: ["elder"],
			title: "单位老同事聚会",
			titleEn: "Old Colleague Reunion",
			text: t("几十年前的称呼又被喊出来，你差点以为还没退休。"),
			textEn: "Old workplace nicknames are called again, and you almost feel unretired.",
			tags: [
				"social",
				"work",
				"happiness"
			],
			baseWeight: 7,
			choices: [
				c("坐主桌叙旧", "关系重新有温度。", { happiness: 3 }, { addFlags: ["social"] }),
				c("听大家近况", "时代从每个人身上流过。", {
					intelligence: 1,
					happiness: 1
				}),
				c("提前回家", "热闹也会累人。", {
					physique: 1,
					happiness: -1
				})
			]
		},
		{
			id: "elder-empty-office",
			stages: ["elder"],
			title: "重返空办公室",
			titleEn: "Return to the Empty Office",
			text: t("旧办公楼即将拆除，你站在空工位前，听见很多年的回声。"),
			textEn: "The old office building is about to be demolished, and years echo from the empty desk.",
			tags: ["work", "happiness"],
			baseWeight: 6,
			choices: [
				c("拍下最后一张照", "记忆有了坐标。", {
					happiness: 2,
					appearance: 1
				}),
				c("带走一支旧笔", "小物件很重。", {
					happiness: 2,
					luck: 1
				}),
				c("默默告别", "心里关上一扇门。", {
					intelligence: 1,
					happiness: 1
				})
			]
		},
		{
			id: "elder-apprentice-visit",
			stages: ["elder"],
			title: "徒弟来访",
			titleEn: "Apprentice Visit",
			text: t("当年手把手带过的人，如今拎着礼物站在门口。"),
			textEn: "Someone you once trained by hand now stands at your door with gifts.",
			tags: [
				"work",
				"warm",
				"social"
			],
			baseWeight: 7,
			choices: [
				c("留他吃饭", "传承变得很具体。", { happiness: 3 }, { addFlags: ["warm"] }),
				c("继续指点", "经验没有过期。", {
					intelligence: 2,
					happiness: 1
				}),
				c("只聊家常", "身份退后，情分留下。", {
					happiness: 2,
					luck: 1
				})
			]
		},
		{
			id: "elder-farewell-speech-video",
			stages: ["elder"],
			rarity: "legendary",
			title: "迟到的退休致辞",
			titleEn: "Late Retirement Speech",
			text: t("多年后，一段遗失的退休致辞录像被找回，屏幕里的你正红着眼眶。"),
			textEn: "Years later, a lost retirement speech video is found, showing you with red eyes on screen.",
			tags: [
				"work",
				"happiness",
				"family"
			],
			baseWeight: 3,
			unique: true,
			choices: [
				c("和家人一起看完", "一生的重量被温柔接住。", {
					happiness: 5,
					luck: 1
				}, { addFlags: ["warm"] }),
				c("发给旧同事", "沉睡的年代重新发声。", {
					happiness: 3,
					appearance: 2
				}, { addFlags: ["social"] }),
				c("独自看很多遍", "眼泪把记忆擦亮。", {
					intelligence: 2,
					happiness: 3
				})
			]
		},
		{
			id: "elder-first-pension",
			stages: ["elder"],
			title: "第一笔养老金",
			titleEn: "First Pension Payment",
			text: t("短信提示响起，你看着那笔钱，想起许多按时上班的早晨。"),
			textEn: "A message announces the payment, and you remember many mornings of arriving on time.",
			tags: [
				"work",
				"happiness",
				"luck"
			],
			baseWeight: 7,
			choices: [
				c("请家人吃饭", "辛苦变成一桌热气。", { happiness: 3 }, { addFlags: ["warm"] }),
				c("存入账户", "安心感很实在。", {
					luck: 2,
					intelligence: 1
				}),
				c("买件想要很久的东西", "奖励终于落到自己身上。", {
					happiness: 2,
					appearance: 1
				})
			]
		},
		{
			id: "elder-retired-craft",
			stages: ["elder"],
			title: "退休后的手艺",
			titleEn: "Craft After Retirement",
			text: t("没有日报和会议后，你把旧手艺慢慢捡了回来。"),
			textEn: "Without reports and meetings, you slowly recover an old craft.",
			tags: [
				"art",
				"happiness",
				"work"
			],
			baseWeight: 6,
			choices: [
				c("做给邻居看", "手艺重新被需要。", {
					happiness: 2,
					appearance: 1
				}, { addFlags: ["social"] }),
				c("教给小孩", "旧技能有了新主人。", {
					intelligence: 1,
					happiness: 2
				}, { addFlags: ["warm"] }),
				c("只自己慢慢做", "安静也很饱满。", { happiness: 2 })
			]
		},
		{
			id: "elder-morning-bus-route",
			stages: ["elder"],
			title: "早班车路线",
			titleEn: "Morning Bus Route",
			text: t("你又坐上那趟曾经通勤的早班车，只是这次不用赶时间。"),
			textEn: "You board the old commuter bus again, except this time there is no rush.",
			tags: ["work", "happiness"],
			baseWeight: 6,
			choices: [
				c("坐到终点", "城市慢慢翻开旧页。", {
					happiness: 2,
					luck: 1
				}),
				c("中途下车散步", "身体和回忆一起动。", {
					physique: 1,
					happiness: 2
				}),
				c("给老伴发照片", "日常多了一点回声。", { happiness: 2 }, { addFlags: ["warm"] })
			]
		},
		{
			id: "elder-archive-box",
			stages: ["elder"],
			title: "档案箱",
			titleEn: "Archive Box",
			text: t("一箱旧证书和奖状被搬出来，灰尘里全是年份。"),
			textEn: "A box of old certificates and awards is brought out, every speck of dust full of years.",
			tags: [
				"work",
				"study",
				"happiness"
			],
			baseWeight: 6,
			choices: [
				c("按年份整理", "一生被重新排好序。", {
					intelligence: 2,
					happiness: 1
				}),
				c("挑几张装框", "荣耀不必总藏着。", {
					appearance: 1,
					happiness: 2
				}),
				c("捐给单位展柜", "个人记忆并入更大的故事。", {
					happiness: 2,
					luck: 1
				})
			]
		}
	];
	//#endregion
	//#region src/data/translations.ts
	var STAGE_LABELS = {
		zh: {
			childhood: "童年",
			teen: "青少年",
			young: "青年",
			middle: "中年",
			elder: "老年"
		},
		en: {
			childhood: "Childhood",
			teen: "Teen Years",
			young: "Young Adult",
			middle: "Midlife",
			elder: "Elder Years"
		}
	};
	var BIRTHPLACE_LABELS = {
		滨海小城: "Seaside Town",
		山城巷口: "Mountain City Alley",
		北方老街: "Northern Old Street",
		江南雨镇: "Rainy Jiangnan Town",
		边境小镇: "Border Town",
		高原村落: "Plateau Village"
	};
	var FAMILY_LABELS = {
		温和普通家庭: "Gentle Ordinary Family",
		忙碌双职工家庭: "Busy Dual-Income Family",
		热闹大家庭: "Lively Extended Family",
		漂泊型家庭: "Rootless Family",
		书香家庭: "Bookish Family",
		务实工薪家庭: "Practical Working Family"
	};
	var STAT_TYPE_LABELS = {
		颜值: "Looks",
		智力: "Intellect",
		体魄: "Body",
		运气: "Luck",
		幸福: "Joy"
	};
	var RANK_LABELS = {
		传奇: "Legendary",
		耀眼: "Brilliant",
		稳健: "Steady",
		普通: "Ordinary",
		平凡: "Plain"
	};
	var CAUSE_LABELS = {
		寿终正寝: "a natural ending",
		身体过载: "physical overload",
		命运终止: "fate closing the book",
		意外身故: "an accident",
		疾病恶化: "worsening illness",
		长期劳损: "long-term strain",
		过度冒险: "reckless risk",
		未知原因: "an unknown cause"
	};
	var FIXED_HISTORY_LABELS = {
		birth: { title: "Birth" },
		rebirth: {
			title: "Rebirth",
			text: "The old life has faded. A new one opens again."
		},
		death: { title: "Life Summary" },
		"career-choice": {
			title: "Eighteen: Choose a Career",
			text: "Adulthood is not the destination. It is the first time the steering wheel is truly in your hands."
		}
	};
	var EVENT_TRANSLATIONS = {
		"child-candy": {
			title: "The Candy Jar Falls",
			text: "You stand on tiptoe and steal one candy. The sweetness lights up the whole day.",
			choices: [
				{
					label: "Share it",
					hint: "Win a little affection."
				},
				{
					label: "Hide it for later",
					hint: "A steady little plan."
				},
				{
					label: "Steal a second one",
					hint: "Greed has a price."
				}
			]
		},
		"child-doodle": {
			title: "Desk Doodles",
			text: "You draw a small world of your own on the corner of the desk.",
			choices: [
				{
					label: "Fill the whole corner",
					hint: "Imagination takes over."
				},
				{
					label: "Erase it at once",
					hint: "Keep discipline intact."
				},
				{
					label: "Invite your deskmate",
					hint: "A social spark."
				}
			]
		},
		"child-rain": {
			title: "Rainy Puddles",
			text: "A rainstorm turns the playground into a natural amusement park.",
			choices: [
				{
					label: "Jump right in",
					hint: "You have a blast."
				},
				{
					label: "Watch from the side",
					hint: "Safe, but dull."
				},
				{
					label: "Start a race",
					hint: "A tiny team captain appears."
				}
			]
		},
		"child-speech": {
			title: "First Time Speaking Up",
			text: "The teacher asks you to stand and say something.",
			choices: [
				{
					label: "Answer loudly",
					hint: "Your courage grows."
				},
				{
					label: "Mumble through it",
					hint: "Barely pass the moment."
				},
				{
					label: "Fake being sick",
					hint: "Save face for now."
				}
			]
		},
		"child-cat": {
			title: "A Stray Rubs Your Leg",
			text: "A dirty little stray chooses you as temporary family.",
			choices: [
				{
					label: "Adopt it",
					hint: "Soft-hearted people are rarely unlucky."
				},
				{
					label: "Feed it and leave",
					hint: "Leave a bit of kindness behind."
				},
				{
					label: "Post a photo",
					hint: "Your social circle approves."
				}
			]
		},
		"child-fever": {
			title: "Fever at Night",
			text: "As your temperature rises, you learn that the body can have a temper too.",
			choices: [
				{
					label: "Take the medicine",
					hint: "You recover quickly."
				},
				{
					label: "Keep watching cartoons",
					hint: "Progress slows a little."
				},
				{
					label: "Force yourself out to play",
					hint: "Too stubborn."
				}
			]
		},
		"teen-exam": {
			title: "Monthly Exam Crash",
			text: "One test paper lights up every weak spot you have.",
			choices: [
				{
					label: "Study late into the night",
					hint: "Win back some points."
				},
				{
					label: "Sleep first",
					hint: "Your mind clears up."
				},
				{
					label: "Blame the hard questions",
					hint: "Shift the pressure away."
				}
			]
		},
		"teen-race": {
			title: "Relay Race",
			text: "On the track, only speed and breath remain.",
			choices: [
				{
					label: "Sprint all out",
					hint: "Fitness pays off."
				},
				{
					label: "Keep a steady pace",
					hint: "Less dramatic, more reliable."
				},
				{
					label: "Show off a little",
					hint: "Make the scene memorable."
				}
			]
		},
		"teen-radio": {
			title: "Campus Radio Recruitment",
			text: "The broadcast room needs help, and you are pushed to the door.",
			choices: [
				{
					label: "Audition",
					hint: "Your voice starts to matter."
				},
				{
					label: "Recommend someone else",
					hint: "Be the helpful one."
				},
				{
					label: "Refuse directly",
					hint: "Protect your comfort zone."
				}
			]
		},
		"teen-note": {
			title: "A Passed Note",
			text: "A tiny folded note lands on your desk.",
			choices: [
				{
					label: "Reply carefully",
					hint: "A relationship starts to sprout."
				},
				{
					label: "Write a short answer",
					hint: "Polite, but restrained."
				},
				{
					label: "Pretend not to see it",
					hint: "A little guilty."
				}
			]
		},
		"teen-training": {
			title: "Competition Training",
			text: "For the first time, you feel effort pulling you out of place.",
			choices: [
				{
					label: "Keep grinding problems",
					hint: "Intellect rises."
				},
				{
					label: "Step outside for air",
					hint: "Your mood improves."
				},
				{
					label: "Study with friends",
					hint: "Push each other forward."
				}
			]
		},
		"teen-runaway": {
			title: "Half a Day Away from Home",
			text: "You sneak out, trying to prove you have already grown up.",
			choices: [
				{
					label: "Sit at the station",
					hint: "See a wider world."
				},
				{
					label: "Browse a bookstore",
					hint: "Books work better than arguing."
				},
				{
					label: "Return early",
					hint: "The relationship softens."
				}
			]
		},
		"child-library": {
			title: "Lost in the Library",
			text: "The shelves feel like a small forest, and you lose track of time inside.",
			choices: [
				{
					label: "Borrow a thick book",
					hint: "Curiosity catches fire."
				},
				{
					label: "Ask the librarian",
					hint: "Learn how to ask for help."
				},
				{
					label: "Read comics in a corner",
					hint: "Joy becomes very specific."
				}
			]
		},
		"child-broken-vase": {
			title: "Broken Vase",
			text: "Shards scatter across the floor, and the room suddenly sounds very quiet.",
			choices: [
				{
					label: "Confess first",
					hint: "Trust is worth more than a vase."
				},
				{
					label: "Clean it up yourself",
					hint: "Clumsy, but responsible."
				},
				{
					label: "Blame the wind",
					hint: "The excuse is light; the guilt is heavy."
				}
			]
		},
		"teen-band": {
			title: "Basement Band",
			text: "In the after-school rehearsal room, noise starts to sound like freedom.",
			choices: [
				{
					label: "Take lead vocals",
					hint: "Your stage sense wakes up."
				},
				{
					label: "Learn bass",
					hint: "Your rhythm steadies."
				},
				{
					label: "Recruit more people",
					hint: "A network begins to form."
				}
			]
		},
		"teen-parttime": {
			title: "Weekend Part-Time Job",
			text: "The first money you earn yourself feels heavier than expected.",
			choices: [
				{
					label: "Save it",
					hint: "Practice delayed gratification."
				},
				{
					label: "Buy milk tea for friends",
					hint: "Joy gets shared."
				},
				{
					label: "Take extra shifts",
					hint: "Hardworking, but exhausting."
				}
			]
		},
		"young-firstjob": {
			title: "First Job",
			text: "Mornings after adulthood start a little earlier and feel much heavier.",
			choices: [
				{
					label: "Work with your head down",
					hint: "Build steady progress."
				},
				{
					label: "Ask for opportunities",
					hint: "Bigger chances appear."
				},
				{
					label: "Observe while slacking",
					hint: "Learn the rules first."
				}
			]
		},
		"young-roommate": {
			title: "Shared Apartment",
			text: "In one room, daily habits reveal more than personality.",
			choices: [
				{
					label: "Cook voluntarily",
					hint: "People like you more."
				},
				{
					label: "Set clear chores",
					hint: "Boundaries stay clean."
				},
				{
					label: "Chat late at night",
					hint: "The bond deepens."
				}
			]
		},
		"young-hop": {
			title: "Job-Hopping Chance",
			text: "A better position, and much more uncertainty.",
			choices: [
				{
					label: "Jump immediately",
					hint: "Luck and nerve step in together."
				},
				{
					label: "Wait a bit longer",
					hint: "Take the steadier path."
				},
				{
					label: "Negotiate first",
					hint: "A more mature move."
				}
			]
		},
		"young-love": {
			title: "Confession Scene",
			text: "You suddenly realize that feelings can make people tremble.",
			choices: [
				{
					label: "Accept boldly",
					hint: "Joy surges upward."
				},
				{
					label: "Decline gently",
					hint: "End it with grace."
				},
				{
					label: "Delay the answer",
					hint: "Let it hang longer."
				}
			]
		},
		"young-trip": {
			title: "First Long Trip",
			text: "The scenery outside the window turns faster than you imagined.",
			choices: [
				{
					label: "Travel on a shoestring",
					hint: "Many surprises await."
				},
				{
					label: "Take keepsake photos",
					hint: "Keep both looks and memories."
				},
				{
					label: "Wander alone",
					hint: "Free, but risky."
				}
			]
		},
		"young-startup": {
			title: "Startup Impulse",
			text: "You feel you can turn one idea into a whole world.",
			choices: [
				{
					label: "Find partners",
					hint: "Expand faster."
				},
				{
					label: "Start as a side project",
					hint: "Keep risk manageable."
				},
				{
					label: "Go all in",
					hint: "Very exciting."
				}
			]
		},
		"young-emptywallet": {
			title: "Empty Wallet",
			text: "Bills and desires knock on your door at the same time.",
			choices: [
				{
					label: "Take gigs immediately",
					hint: "Your body and will get squeezed."
				},
				{
					label: "Cut expenses hard",
					hint: "Joy dips a little."
				},
				{
					label: "Borrow from friends",
					hint: "Social costs rise."
				}
			]
		},
		"young-sideproject": {
			title: "Side Project Launch",
			text: "You turn your nights into a small product and wait for the world to answer.",
			choices: [
				{
					label: "Polish it carefully",
					hint: "The work becomes sturdier."
				},
				{
					label: "Launch quickly",
					hint: "Let opportunity start moving."
				},
				{
					label: "Stay up chasing charts",
					hint: "The numbers look good; your body objects."
				}
			]
		},
		"young-city-night": {
			title: "Late Ride Home",
			text: "The last train's lights show everyone's fatigue with perfect fairness.",
			choices: [
				{
					label: "Call home",
					hint: "Distance shrinks through voice."
				},
				{
					label: "Review the day",
					hint: "Experience settles in."
				},
				{
					label: "Buy a late snack",
					hint: "Brief joy still works."
				}
			]
		},
		"middle-family": {
			title: "Parent-Child Conflict",
			text: "For the first time, you change from the cared-for one into the one who must explain.",
			choices: [
				{
					label: "Sit down and talk",
					hint: "Repair the relationship."
				},
				{
					label: "Cool down first",
					hint: "Avoid an explosion."
				},
				{
					label: "Give in directly",
					hint: "Swallow some grievance."
				}
			]
		},
		"middle-checkup": {
			title: "Checkup Report",
			text: "Numbers on paper start reminding you to stop staying up late.",
			choices: [
				{
					label: "Start exercising",
					hint: "The body rebounds."
				},
				{
					label: "Adjust your diet",
					hint: "Slow progress still counts."
				},
				{
					label: "Pretend not to see it",
					hint: "The problem will return."
				}
			]
		},
		"middle-turn": {
			title: "Midlife Turn",
			text: "You begin asking yourself again: what kind of life do you want?",
			choices: [
				{
					label: "Learn a new skill",
					hint: "Intellect rises."
				},
				{
					label: "Move to an easier role",
					hint: "Joy becomes steadier."
				},
				{
					label: "Keep pushing through",
					hint: "Resilience grows."
				}
			]
		},
		"middle-wedding": {
			title: "A Friend's Wedding",
			text: "Someone says a lifetime vow out loud, and you suddenly go quiet.",
			choices: [
				{
					label: "Give a toast",
					hint: "Social warmth rises."
				},
				{
					label: "Cry quietly",
					hint: "Let emotion out."
				},
				{
					label: "Drink until tipsy",
					hint: "Lively, but loose."
				}
			]
		},
		"middle-crisis": {
			title: "Project Crisis",
			text: "One mistake pulls at many people's livelihoods.",
			choices: [
				{
					label: "Fix it overnight",
					hint: "Your ability is noticed."
				},
				{
					label: "Coordinate help",
					hint: "The team gets stronger."
				},
				{
					label: "Build a fallback plan",
					hint: "Risk gets contained."
				}
			]
		},
		"middle-nightschool": {
			title: "Night School Enrollment",
			text: "Daytime belongs to work; night finally lets you study what you truly want.",
			choices: [
				{
					label: "Attend seriously",
					hint: "Intellect keeps rising."
				},
				{
					label: "Pick interesting classes",
					hint: "Joy rises."
				},
				{
					label: "Slack after a few days",
					hint: "Procrastination feels easy."
				}
			]
		},
		"middle-trip": {
			title: "Family Trip",
			text: "Put daily life down for a few days, and relationships loosen a little.",
			choices: [
				{
					label: "Make an itinerary",
					hint: "A strong sense of order."
				},
				{
					label: "Follow chance",
					hint: "Luck gets a voice."
				},
				{
					label: "Handle photos",
					hint: "Leave many memories."
				}
			]
		},
		"middle-parents": {
			title: "Parents' Checkup",
			text: "You realize you have started reading reports for people older than you.",
			choices: [
				{
					label: "Go to the follow-up",
					hint: "Peace of mind matters more than efficiency."
				},
				{
					label: "Research the details",
					hint: "Turn panic into a plan."
				},
				{
					label: "Hire care help",
					hint: "Learn to share responsibility."
				}
			]
		},
		"middle-community": {
			title: "Community Meeting",
			text: "Small neighborhood matters can become a real experiment in governance.",
			choices: [
				{
					label: "Chair the meeting",
					hint: "You pull order back into the room."
				},
				{
					label: "Mediate the conflict",
					hint: "Tempers cool down slowly."
				},
				{
					label: "Stay on the sidelines",
					hint: "Avoid extra trouble."
				}
			]
		},
		"elder-retire": {
			title: "Retirement Jog",
			text: "Speed no longer matters; breathing becomes the reward.",
			choices: [
				{
					label: "Keep morning runs",
					hint: "Slow physical decline."
				},
				{
					label: "Just take walks",
					hint: "Easy movement still counts."
				},
				{
					label: "Go with friends",
					hint: "Companionship matters more."
				}
			]
		},
		"elder-grandkids": {
			title: "Younger Family Visits",
			text: "Someone treats your stories like legends.",
			choices: [
				{
					label: "Tell old stories",
					hint: "Memory becomes valuable."
				},
				{
					label: "Teach a few tricks",
					hint: "Experience gets passed on."
				},
				{
					label: "Slip them pocket money",
					hint: "Joy is straightforward."
				}
			]
		},
		"elder-dance": {
			title: "Square Dance Lead",
			text: "You stand at the front of the line, and rhythm comes back.",
			choices: [
				{
					label: "Lead the beat",
					hint: "Presence feels strong."
				},
				{
					label: "Follow and learn",
					hint: "The body keeps moving."
				},
				{
					label: "Bring more people",
					hint: "The social space expands."
				}
			]
		},
		"elder-friend": {
			title: "Old Friend Reunion",
			text: "A wrinkled face folds many years back into the present.",
			choices: [
				{
					label: "Hug tightly",
					hint: "Emotion fills the room."
				},
				{
					label: "Catch up",
					hint: "More like grown adults."
				},
				{
					label: "Sit together in silence",
					hint: "No explanation needed."
				}
			]
		},
		"elder-health": {
			title: "Health Alert",
			text: "Your body reminds you in a quieter way.",
			choices: [
				{
					label: "Treat it seriously",
					hint: "Your condition steadies."
				},
				{
					label: "Adjust your routine",
					hint: "Repair slowly."
				},
				{
					label: "Keep forcing it",
					hint: "Danger signs sharpen."
				}
			]
		},
		"elder-memoir": {
			title: "Memoir",
			text: "You start wanting to leave behind what you have lived.",
			choices: [
				{
					label: "Write it down",
					hint: "Intellect and joy settle in."
				},
				{
					label: "Record audio",
					hint: "Your voice remains."
				},
				{
					label: "Sort old photos",
					hint: "Memories become clearer."
				}
			]
		},
		"elder-volunteer": {
			title: "Silver Volunteer Team",
			text: "You give your newly free time to people who need it more.",
			choices: [
				{
					label: "Sort supplies",
					hint: "Your hands and feet still work well."
				},
				{
					label: "Teach phone basics",
					hint: "Experience finds a new use."
				},
				{
					label: "Organize shifts",
					hint: "The team gains an anchor."
				}
			]
		},
		"elder-lost-way": {
			title: "Lost at Dusk",
			text: "A familiar street corner turns strange, and you slowly stop walking.",
			choices: [
				{
					label: "Share your location",
					hint: "Admit that help is needed."
				},
				{
					label: "Walk back by memory",
					hint: "Old experience still works."
				},
				{
					label: "Force your way around",
					hint: "Refusing age has a price."
				}
			]
		},
		"elder-farewell": {
			title: "Farewell Moment",
			text: "You know the end is nearby, but panic no longer leads.",
			choices: [
				{
					label: "Accept calmly",
					hint: "It feels complete."
				},
				{
					label: "Look at the world once more",
					hint: "Remember a little more light."
				},
				{
					label: "Leave a smile behind",
					hint: "Still smiling at the end."
				}
			]
		},
		"child-shadow-puppet": {
			title: "Shadow Puppet Theater",
			text: "During a power outage, your hand shadows turn the wall into a stage.",
			choices: [
				{
					label: "Tell a full story",
					hint: "Imagination gains structure."
				},
				{
					label: "Make family laugh",
					hint: "The room feels bright again."
				},
				{
					label: "Practice late at night",
					hint: "Obsession costs some strength."
				}
			]
		},
		"child-science-fair": {
			title: "Little Science Booth",
			text: "You build a crooked device from cardboard, bulbs, and batteries.",
			choices: [
				{
					label: "Explain carefully",
					hint: "Expression and understanding rise together."
				},
				{
					label: "Improve it on site",
					hint: "Messy, but effective."
				},
				{
					label: "Let classmates try it",
					hint: "Excitement matters more than prizes."
				}
			]
		},
		"child-neighbor-grandma": {
			title: "Neighbor Grandma's Lunchbox",
			text: "On the way home from school, the neighbor grandma presses a warm lunchbox into your hands.",
			choices: [
				{
					label: "Thank her properly",
					hint: "Being cared for feels steady."
				},
				{
					label: "Carry groceries for her",
					hint: "A small body can still help."
				},
				{
					label: "Give her a drawing",
					hint: "Clumsy, but sincere."
				}
			]
		},
		"child-treehouse": {
			title: "Treehouse Hideout",
			text: "A few boards and a rope become your high little kingdom.",
			choices: [
				{
					label: "Handle the building",
					hint: "Body and hands both train."
				},
				{
					label: "Make the rules",
					hint: "The small team gains order."
				},
				{
					label: "Invite new friends",
					hint: "The base gets livelier."
				}
			]
		},
		"child-lost-ticket": {
			title: "Lost Movie Ticket",
			text: "The movie ticket in your pocket disappears, leaving expectation hanging in the air.",
			choices: [
				{
					label: "Search the route",
					hint: "Patience creates a chance."
				},
				{
					label: "Tell family honestly",
					hint: "Disappointment does not become blame."
				},
				{
					label: "Pretend nothing happened",
					hint: "Your mood quietly worsens."
				}
			]
		},
		"child-comet-wish": {
			title: "Comet Wish",
			text: "A long-tailed light crosses the night sky, as if passing your window on purpose.",
			choices: [
				{
					label: "Make a grand wish",
					hint: "A kind of courage lights up."
				},
				{
					label: "Wish family safety",
					hint: "Gentleness stays in your heart."
				},
				{
					label: "Draw it down",
					hint: "One moment becomes a lasting memory."
				}
			]
		},
		"teen-debate-final": {
			title: "Debate Final",
			text: "Under the spotlight, every sentence feels like a chess piece needing an exact landing.",
			choices: [
				{
					label: "Attack head-on",
					hint: "Your logic turns sharp."
				},
				{
					label: "Ask a sudden question",
					hint: "Momentum rises at once."
				},
				{
					label: "Review afterward",
					hint: "Win or lose, it becomes experience."
				}
			]
		},
		"teen-secret-club": {
			title: "Secret Club",
			text: "A few people exchange passwords in an old classroom, seriously rehearsing youth.",
			choices: [
				{
					label: "Join the planning",
					hint: "Organization ability appears."
				},
				{
					label: "Make the posters",
					hint: "Your taste gets noticed."
				},
				{
					label: "Keep some distance",
					hint: "Curiosity stays controlled."
				}
			]
		},
		"teen-dream-college": {
			title: "Dream School Brochure",
			text: "A few thin pages make the future feel both near and far.",
			choices: [
				{
					label: "Pin it above the desk",
					hint: "The goal starts working on you."
				},
				{
					label: "Turn it into a plan",
					hint: "Ambition becomes concrete."
				},
				{
					label: "Daydream for a day",
					hint: "Joy arrives quickly."
				}
			]
		},
		"teen-street-performance": {
			title: "Street Performance",
			text: "A temporary stage outside the mall is missing one person, and you are pushed onto it.",
			choices: [
				{
					label: "Perform anyway",
					hint: "After embarrassment comes growth."
				},
				{
					label: "Bring the crowd in",
					hint: "You light up the mood."
				},
				{
					label: "Retreat backstage",
					hint: "Safe, but regretful."
				}
			]
		},
		"teen-code-night": {
			title: "Coding Through the Night",
			text: "For the first time, the characters on screen truly understand what you mean.",
			choices: [
				{
					label: "Keep optimizing",
					hint: "Your mind lights up."
				},
				{
					label: "Send it to friends",
					hint: "Feedback becomes real."
				},
				{
					label: "Work until dawn",
					hint: "Achievement and exhaustion arrive together."
				}
			]
		},
		"teen-rescue-rain": {
			title: "Rainstorm Rescue",
			text: "A sudden storm traps many people, and you happen to have spare rain gear.",
			choices: [
				{
					label: "Share with strangers",
					hint: "Kindness spreads outward."
				},
				{
					label: "Walk a classmate home",
					hint: "The relationship grows closer."
				},
				{
					label: "Dash home alone",
					hint: "Messy, but fast."
				}
			]
		},
		"young-viral-post": {
			title: "Viral Post",
			text: "A casual paragraph you write gets shared far beyond people you know.",
			choices: [
				{
					label: "Keep posting",
					hint: "Expression gets rewarded."
				},
				{
					label: "Respond carefully",
					hint: "Attention does not rush your head."
				},
				{
					label: "Accept invitations",
					hint: "Opportunity comes with risk."
				}
			]
		},
		"young-lottery-ticket": {
			title: "Winning Ticket",
			text: "The convenience store owner checks the numbers again and again, then looks up at you for a long time.",
			choices: [
				{
					label: "Save it quietly",
					hint: "Good luck is held steady."
				},
				{
					label: "Take family traveling",
					hint: "Money turns into bright memories."
				},
				{
					label: "Invest in your dream",
					hint: "Fate moves onto a fast road."
				}
			]
		},
		"young-research-breakthrough": {
			title: "Research Breakthrough",
			text: "You stare at the data for a long time and suddenly find the pattern hiding inside.",
			choices: [
				{
					label: "Write a paper",
					hint: "The result becomes fixed."
				},
				{
					label: "Share it openly",
					hint: "Influence spreads."
				},
				{
					label: "Dig deeper",
					hint: "Focus consumes the body."
				}
			]
		},
		"young-mentor": {
			title: "Timely Mentor",
			text: "In an ordinary conversation, someone helps clean the signposts on your road.",
			choices: [
				{
					label: "Ask seriously",
					hint: "Experience saves detours."
				},
				{
					label: "Act immediately",
					hint: "The chance gets caught."
				},
				{
					label: "Keep in touch",
					hint: "Connections slowly form."
				}
			]
		},
		"young-marathon": {
			title: "City Marathon",
			text: "You run forward in the crowd, hearing only heartbeat and footsteps.",
			choices: [
				{
					label: "Finish the whole race",
					hint: "Your body remembers persistence."
				},
				{
					label: "Run at your pace",
					hint: "No need to force a hero scene."
				},
				{
					label: "Cross with a friend",
					hint: "Companionship matters beyond winning."
				}
			]
		},
		"young-broken-heart": {
			title: "Long Night After Love",
			text: "A message stops on the screen, and the night suddenly becomes very long.",
			choices: [
				{
					label: "Cry properly",
					hint: "Emotion slowly drains away."
				},
				{
					label: "Have tea with friends",
					hint: "Someone catches you."
				},
				{
					label: "Throw yourself into work",
					hint: "Busy days cover the pain."
				}
			]
		},
		"young-housewarming": {
			title: "First Light at Home",
			text: "The room is still empty, but when the light turns on, you feel you have landed somewhere.",
			choices: [
				{
					label: "Decorate slowly",
					hint: "Life gains texture."
				},
				{
					label: "Invite friends over",
					hint: "The room gains voices."
				},
				{
					label: "Plan the budget first",
					hint: "Stabilize long-term life."
				}
			]
		},
		"young-overseas-offer": {
			title: "Overseas Offer",
			text: "One email connects you to a city you do not know.",
			choices: [
				{
					label: "Accept the offer",
					hint: "Your view opens wider."
				},
				{
					label: "Negotiate carefully",
					hint: "Maturity creates room."
				},
				{
					label: "Stay where you are",
					hint: "Stability has value too."
				}
			]
		},
		"middle-book-published": {
			title: "Book Published",
			text: "You hand years of accumulation to the printing press, and the pages return smelling new.",
			choices: [
				{
					label: "Host a sharing event",
					hint: "Being understood is a major reward."
				},
				{
					label: "Start the next book",
					hint: "The passion has not cooled."
				},
				{
					label: "Send it to old friends",
					hint: "Time gains an echo."
				}
			]
		},
		"middle-old-letter": {
			title: "Reading an Old Letter",
			text: "Deep in a drawer, you find an old letter with yellowed edges.",
			choices: [
				{
					label: "Reply to the past",
					hint: "Something inside gets sorted."
				},
				{
					label: "Save a photo",
					hint: "Memory gains another backup."
				},
				{
					label: "Contact the writer",
					hint: "An old bond lights up again."
				}
			]
		},
		"middle-career-award": {
			title: "Career Medal",
			text: "When your name is read on stage, you suddenly remember many unseen nights.",
			choices: [
				{
					label: "Give thanks on stage",
					hint: "The light reaches you."
				},
				{
					label: "Thank the team",
					hint: "Share the honor with more people."
				},
				{
					label: "Accept quietly",
					hint: "You feel steady inside."
				}
			]
		},
		"middle-market-crash": {
			title: "Market Freeze",
			text: "Messages pop up one after another, and many plans suddenly need recalculation.",
			choices: [
				{
					label: "Cut expenses",
					hint: "Keep the boat steady first."
				},
				{
					label: "Find a new path",
					hint: "Pressure can still hide opportunity."
				},
				{
					label: "Force the old plan",
					hint: "The cost becomes obvious."
				}
			]
		},
		"middle-second-spring": {
			title: "Second Spring",
			text: "Age has not turned off affection; it only makes it arrive more quietly.",
			choices: [
				{
					label: "Move closer seriously",
					hint: "Gentleness grows again."
				},
				{
					label: "Keep proper distance",
					hint: "Cherish it with restraint."
				},
				{
					label: "Write the feelings down",
					hint: "Emotion finds an exit."
				}
			]
		},
		"middle-quiet-surgery": {
			title: "Minor Surgery",
			text: "The hospital window is bright, and you seriously press pause for yourself for the first time.",
			choices: [
				{
					label: "Recover properly",
					hint: "The body returns to track."
				},
				{
					label: "Let family help",
					hint: "Being cared for is not weakness."
				},
				{
					label: "Rush back to work",
					hint: "Recovery gets interrupted."
				}
			]
		},
		"middle-mentor-young": {
			title: "Mentoring a Newcomer",
			text: "The younger person has many questions, and you discover that you now have answers.",
			choices: [
				{
					label: "Explain patiently",
					hint: "Experience gets passed down."
				},
				{
					label: "Let them try",
					hint: "Trust can grow ability."
				},
				{
					label: "Do it for them",
					hint: "Efficient, but tiring."
				}
			]
		},
		"elder-aurora-trip": {
			title: "Aurora Journey",
			text: "At the end of the snowfield, a green curtain of light slowly opens across the sky.",
			choices: [
				{
					label: "Watch quietly",
					hint: "Peace reaches a deep place."
				},
				{
					label: "Send photos to family",
					hint: "The miracle is shared."
				},
				{
					label: "Make a final wish",
					hint: "Good luck falls like snow."
				}
			]
		},
		"elder-garden-harvest": {
			title: "Garden Harvest",
			text: "What you planted finally fills the basket, and the smell of soil carries sweetness.",
			choices: [
				{
					label: "Share with neighbors",
					hint: "Harvest becomes relationship."
				},
				{
					label: "Preserve it slowly",
					hint: "Days get stored away."
				},
				{
					label: "Keep turning soil",
					hint: "The body still wants to move."
				}
			]
		},
		"elder-final-class": {
			title: "Final Class",
			text: "You are invited back to teach a class, facing people much younger than you.",
			choices: [
				{
					label: "Tell real experiences",
					hint: "Experience lands harder than advice."
				},
				{
					label: "Answer questions",
					hint: "Your thinking stays clear."
				},
				{
					label: "Leave contact info",
					hint: "The connection stays open."
				}
			]
		},
		"elder-antique-discovery": {
			title: "Old Object Appraisal",
			text: "An old object kept at home for years is studied very carefully by an appraiser.",
			choices: [
				{
					label: "Leave it to descendants",
					hint: "Value becomes inheritance."
				},
				{
					label: "Donate it to a museum",
					hint: "The story is seen by more people."
				},
				{
					label: "Sell it for comfort",
					hint: "Reality needs care too."
				}
			]
		},
		"elder-pacemaker": {
			title: "Heartbeat Device",
			text: "A small machine takes over part of the rhythm, and you relearn trust in your body.",
			choices: [
				{
					label: "Follow medical advice",
					hint: "The rhythm slowly steadies."
				},
				{
					label: "Track daily condition",
					hint: "Carefulness brings security."
				},
				{
					label: "Skip some checkups",
					hint: "Risk hides inside convenience."
				}
			]
		},
		"elder-heritage-foundation": {
			title: "Small Legacy Fund",
			text: "You give part of your savings to the future and ask it to help younger people.",
			choices: [
				{
					label: "Support students",
					hint: "Hope gets passed on."
				},
				{
					label: "Support the community",
					hint: "The nearby world improves."
				},
				{
					label: "Stay anonymous",
					hint: "Being unseen still feels satisfying."
				}
			]
		},
		"young-office-crush": {
			title: "Heartbeat in the Elevator",
			text: "In the morning elevator, you and that familiar coworker press the same floor button.",
			choices: [
				{
					label: "Start a chat",
					hint: "The relationship gets an opening."
				},
				{
					label: "Just nod and smile",
					hint: "Restrained and proper."
				},
				{
					label: "Pretend to check your phone",
					hint: "The heartbeat stays hidden."
				}
			]
		},
		"young-deadline-date": {
			title: "Deadline Date Clash",
			text: "A project deadline and an important date land on the same night.",
			choices: [
				{
					label: "Deliver first, then go",
					hint: "Tiring, but steady."
				},
				{
					label: "Honestly reschedule",
					hint: "Honesty protects trust."
				},
				{
					label: "Rush both sides",
					hint: "Thrilling, but messy."
				}
			]
		},
		"young-client-dinner": {
			title: "Ex at the Client Dinner",
			text: "As dinner begins, you notice someone once close sitting with the client team.",
			choices: [
				{
					label: "Keep it professional",
					hint: "Maturity holds down the awkwardness."
				},
				{
					label: "Talk after dinner",
					hint: "Old feelings open slightly."
				},
				{
					label: "Leave early with an excuse",
					hint: "The scene stays stable, but your mood does not."
				}
			]
		},
		"young-shared-umbrella": {
			title: "One Umbrella After Overtime",
			text: "Rain pours outside the office, leaving one umbrella and a walk of awkward length.",
			choices: [
				{
					label: "Share the umbrella",
					hint: "The distance suddenly shrinks."
				},
				{
					label: "Give them the umbrella",
					hint: "Graceful and kind."
				},
				{
					label: "Run into the rain",
					hint: "Messy, but stylish."
				}
			]
		},
		"young-promotion-or-love": {
			title: "Promotion and Confession",
			text: "On the same day, you receive a major promotion chance and a confession that needs an answer now.",
			choices: [
				{
					label: "Hold both seriously",
					hint: "Life suddenly accelerates."
				},
				{
					label: "Protect the career first",
					hint: "Ambition wins this round."
				},
				{
					label: "Run toward that person",
					hint: "Feeling beats every calculation."
				}
			]
		},
		"young-secret-office-romance": {
			title: "Secret Office Romance",
			text: "You hide affection between meeting notes and coffee cups.",
			choices: [
				{
					label: "Keep it quiet",
					hint: "Sweetness is preserved carefully."
				},
				{
					label: "Make it public",
					hint: "Pressure and blessings arrive together."
				},
				{
					label: "Pause the closeness",
					hint: "Reason hurts a little."
				}
			]
		},
		"young-startup-couple": {
			title: "Startup Couple",
			text: "You write love and business plans on the same whiteboard.",
			choices: [
				{
					label: "Define clear roles",
					hint: "Both love and project steady up."
				},
				{
					label: "Charge on passion",
					hint: "The fire is strong and costly."
				},
				{
					label: "Keep it as a side project",
					hint: "Slower can last longer."
				}
			]
		},
		"young-transfer-lover": {
			title: "Transfer Order",
			text: "One transfer order ties career growth to a long-distance relationship.",
			choices: [
				{
					label: "Accept the transfer",
					hint: "Your view widens and longing lengthens."
				},
				{
					label: "Ask to stay",
					hint: "You choose the person in front of you."
				},
				{
					label: "Agree to revisit in six months",
					hint: "Leave room for the future."
				}
			]
		},
		"young-interview-ring": {
			title: "Ring Before the Interview",
			text: "Ten minutes before the final interview, your partner sends a ring photo and asks if you like it.",
			choices: [
				{
					label: "Smile and say yes",
					hint: "Your heart gains another layer of courage."
				},
				{
					label: "Focus on the interview first",
					hint: "Push emotion back onto track."
				},
				{
					label: "Go speechless from nerves",
					hint: "Happiness can disrupt performance too."
				}
			]
		},
		"young-coworker-farewell": {
			title: "Farewell Drinks",
			text: "The person you never confessed to will leave this building after tonight.",
			choices: [
				{
					label: "Finally say it",
					hint: "Regret gets stopped in time."
				},
				{
					label: "Offer only blessings",
					hint: "Kindness stops at the right place."
				},
				{
					label: "Drink too much",
					hint: "The truth comes out too messily."
				}
			]
		},
		"middle-mortgage-storm": {
			title: "Mortgage Storm",
			text: "Income suddenly shrinks, but the mortgage date keeps coming.",
			choices: [
				{
					label: "Rebuild the budget",
					hint: "Stabilize life first."
				},
				{
					label: "Tell the family plainly",
					hint: "The pressure gets carried together."
				},
				{
					label: "Patch one hole with another",
					hint: "You breathe briefly, but risk grows."
				}
			]
		},
		"middle-parent-dementia": {
			title: "Father Lost in the City",
			text: "The call says your father has not come home on time, and your heart drops.",
			choices: [
				{
					label: "Call police and search",
					hint: "Panic becomes action."
				},
				{
					label: "Mobilize relatives and friends",
					hint: "Your network catches the crisis."
				},
				{
					label: "Lose sleep in guilt",
					hint: "Love turns into exhaustion."
				}
			]
		},
		"middle-teen-rebellion": {
			title: "Child Out All Night",
			text: "At two in the morning, your child’s room is empty and the phone goes unanswered.",
			choices: [
				{
					label: "Calmly contact classmates",
					hint: "Methods help more than anger."
				},
				{
					label: "Go out searching",
					hint: "Your body runs with your heart."
				},
				{
					label: "Argue after they return",
					hint: "Fear turns into hurtful words."
				}
			]
		},
		"middle-marriage-freeze": {
			title: "Marriage Cold War",
			text: "Only dishes sound at the table, and both of you know today is not the real issue.",
			choices: [
				{
					label: "Schedule a real talk",
					hint: "The ice starts loosening."
				},
				{
					label: "Do chores together",
					hint: "Start repairing from small things."
				},
				{
					label: "Stay silent",
					hint: "Quiet can harden."
				}
			]
		},
		"middle-hospital-consent": {
			title: "Surgery Consent Form",
			text: "The corridor lights are painfully white as the doctor slides a consent form toward you.",
			choices: [
				{
					label: "Sign and wait outside",
					hint: "Fear is pressed into responsibility."
				},
				{
					label: "Seek a second opinion",
					hint: "Reason wins back some control."
				},
				{
					label: "Break down, then stand up",
					hint: "Life forces hard bone to grow."
				}
			]
		},
		"middle-family-business-debt": {
			title: "Relative in Debt",
			text: "A relative you barely contact arrives and asks for a large loan.",
			choices: [
				{
					label: "Lend only what you can bear",
					hint: "Kindness stays within boundaries."
				},
				{
					label: "Help find work",
					hint: "Harder than giving money."
				},
				{
					label: "Lend it all anyway",
					hint: "Obligation is expensive."
				}
			]
		},
		"middle-school-fee": {
			title: "School Choice Bill",
			text: "A tuition list sits on the table, carrying the whole family’s expectations.",
			choices: [
				{
					label: "Stay within means",
					hint: "Do not let the future crush the present."
				},
				{
					label: "Discuss it with the child",
					hint: "The choice becomes shared work."
				},
				{
					label: "Work extra hours",
					hint: "Income starts chasing the bill."
				}
			]
		},
		"middle-sibling-inheritance": {
			title: "Inheritance Split",
			text: "Family sits at one table, while numbers reveal everyone clearly.",
			choices: [
				{
					label: "Follow the rules",
					hint: "Clarity reduces resentment."
				},
				{
					label: "Yield a little",
					hint: "The relationship weighs more than the share."
				},
				{
					label: "Argue your case",
					hint: "You hold your boundary."
				}
			]
		},
		"middle-job-loss-at-home": {
			title: "Dinner After Job Loss",
			text: "You bring news of layoffs home; the soup is warm, but words are hard.",
			choices: [
				{
					label: "Say it clearly",
					hint: "Home is not only for good news."
				},
				{
					label: "Send resumes first",
					hint: "Action presses down panic."
				},
				{
					label: "Hide it for a few days",
					hint: "Pressure ferments alone."
				}
			]
		},
		"middle-caregiver-burnout": {
			title: "Caregiver Burnout",
			text: "Children, parents, and work all call for you, and you realize your own battery is nearly empty.",
			choices: [
				{
					label: "Ask family to share it",
					hint: "Responsibility finally gets divided."
				},
				{
					label: "Hire professional help",
					hint: "Efficiency saves back some life."
				},
				{
					label: "Keep carrying it alone",
					hint: "You are strong, and truly tired."
				}
			]
		},
		"elder-retirement-watch": {
			title: "Retirement Watch",
			text: "The commemorative watch in the drawer stops at an afternoon, and you remember your last clock-out.",
			choices: [
				{
					label: "Wind it again",
					hint: "Time starts moving softly."
				},
				{
					label: "Tell younger family",
					hint: "Old work becomes a story."
				},
				{
					label: "Put it back",
					hint: "Some chapters are complete."
				}
			]
		},
		"elder-old-badge": {
			title: "Old Work Badge",
			text: "The plastic case has yellowed, and the photo still shows your younger urgency.",
			choices: [
				{
					label: "Clean and keep it",
					hint: "Youth is treated seriously."
				},
				{
					label: "Open the old colleague chat",
					hint: "Names light up one by one."
				},
				{
					label: "Laugh at your old self",
					hint: "Make peace with the past lightly."
				}
			]
		},
		"elder-company-reunion": {
			title: "Old Colleague Reunion",
			text: "Old workplace nicknames are called again, and you almost feel unretired.",
			choices: [
				{
					label: "Sit at the main table",
					hint: "Connections regain warmth."
				},
				{
					label: "Listen to everyone",
					hint: "An era flows through each person."
				},
				{
					label: "Go home early",
					hint: "Noise can be tiring too."
				}
			]
		},
		"elder-empty-office": {
			title: "Return to the Empty Office",
			text: "The old office building is about to be demolished, and years echo from the empty desk.",
			choices: [
				{
					label: "Take one last photo",
					hint: "Memory gains coordinates."
				},
				{
					label: "Take an old pen",
					hint: "A small object feels heavy."
				},
				{
					label: "Say goodbye silently",
					hint: "A door closes inside."
				}
			]
		},
		"elder-apprentice-visit": {
			title: "Apprentice Visit",
			text: "Someone you once trained by hand now stands at your door with gifts.",
			choices: [
				{
					label: "Keep them for dinner",
					hint: "Legacy becomes concrete."
				},
				{
					label: "Keep giving advice",
					hint: "Experience has not expired."
				},
				{
					label: "Just talk about life",
					hint: "Titles step back; affection remains."
				}
			]
		},
		"elder-farewell-speech-video": {
			title: "Late Retirement Speech",
			text: "Years later, a lost retirement speech video is found, showing you with red eyes on screen.",
			choices: [
				{
					label: "Watch it with family",
					hint: "The weight of a life is gently caught."
				},
				{
					label: "Send it to old colleagues",
					hint: "A sleeping era speaks again."
				},
				{
					label: "Watch it alone many times",
					hint: "Tears polish the memory bright."
				}
			]
		},
		"elder-first-pension": {
			title: "First Pension Payment",
			text: "A message announces the payment, and you remember many mornings of arriving on time.",
			choices: [
				{
					label: "Treat family to dinner",
					hint: "Hard work becomes a warm table."
				},
				{
					label: "Put it in savings",
					hint: "Security feels concrete."
				},
				{
					label: "Buy something long wanted",
					hint: "The reward finally lands on you."
				}
			]
		},
		"elder-retired-craft": {
			title: "Craft After Retirement",
			text: "Without reports and meetings, you slowly recover an old craft.",
			choices: [
				{
					label: "Show neighbors",
					hint: "The craft is needed again."
				},
				{
					label: "Teach children",
					hint: "An old skill gains a new owner."
				},
				{
					label: "Work quietly alone",
					hint: "Silence can still feel full."
				}
			]
		},
		"elder-morning-bus-route": {
			title: "Morning Bus Route",
			text: "You board the old commuter bus again, except this time there is no rush.",
			choices: [
				{
					label: "Ride to the end",
					hint: "The city slowly opens old pages."
				},
				{
					label: "Get off and walk",
					hint: "Body and memory move together."
				},
				{
					label: "Send your partner a photo",
					hint: "Daily life gains a small echo."
				}
			]
		},
		"elder-archive-box": {
			title: "Archive Box",
			text: "A box of old certificates and awards is brought out, every speck of dust full of years.",
			choices: [
				{
					label: "Sort by year",
					hint: "A life gets reordered."
				},
				{
					label: "Frame a few",
					hint: "Honor does not always need hiding."
				},
				{
					label: "Donate them to the workplace display",
					hint: "Personal memory joins a larger story."
				}
			]
		}
	};
	function localizeBirthplace(value, locale) {
		return locale === "zh" ? value : BIRTHPLACE_LABELS[value] ?? value;
	}
	function localizeFamily(value, locale) {
		return locale === "zh" ? value : FAMILY_LABELS[value] ?? value;
	}
	function localizeTalent(value, locale) {
		if (locale === "zh") {
			for (const [source, translated] of Object.entries(STAT_TYPE_LABELS)) if (value === `${translated}-type`) return `${source}型`;
			return value;
		}
		for (const [source, translated] of Object.entries(STAT_TYPE_LABELS)) if (value === `${source}型` || value === `${translated}-type`) return `${translated}-type`;
		return value;
	}
	function localizeRank(value, locale) {
		return locale === "zh" ? value : RANK_LABELS[value] ?? value;
	}
	function localizeCause(value, locale) {
		return locale === "zh" ? value : CAUSE_LABELS[value] ?? value;
	}
	function localizeStage(stage, locale) {
		return STAGE_LABELS[locale][stage];
	}
	function localizeEventTitle(id, fallback, locale) {
		return locale === "zh" ? fallback : EVENT_TRANSLATIONS[id]?.title ?? FIXED_HISTORY_LABELS[id]?.title ?? fallback;
	}
	function localizeEventText(id, fallback, locale) {
		if (locale === "zh") return fallback;
		if (id === "birth") {
			const match = fallback.match(/^出生在(.+)，来自(.+)。(你带着前世残响出生。|你干干净净地来到这里。) 天赋更偏向(.+)。$/);
			if (match) {
				const legacy = match[3] === "你带着前世残响出生。" ? "You are born with echoes from a past life." : "You arrive with a clean first page.";
				return `Born in ${localizeBirthplace(match[1], locale)}, into a ${localizeFamily(match[2], locale)}. ${legacy} Your talent leans toward ${localizeTalent(match[4], locale)}.`;
			}
		}
		if (id === "death") {
			const match = fallback.match(/^你在(\d+)岁时结束这段人生，原因是(.+)。$/);
			if (match) return `Your life ends at age ${match[1]} because of ${localizeCause(match[2], locale)}.`;
		}
		return EVENT_TRANSLATIONS[id]?.text ?? FIXED_HISTORY_LABELS[id]?.text ?? fallback;
	}
	function localizeEventChoice(id, index, label, hint, locale) {
		const choice = EVENT_TRANSLATIONS[id]?.choices[index];
		return {
			label: locale === "zh" ? label : choice?.label ?? label,
			hint: locale === "zh" ? hint : choice?.hint ?? hint
		};
	}
	function statTypeFromKey(key, locale) {
		return {
			zh: {
				appearance: "颜值型",
				intelligence: "智力型",
				physique: "体魄型",
				luck: "运气型",
				happiness: "幸福型"
			},
			en: {
				appearance: "Looks-type",
				intelligence: "Intellect-type",
				physique: "Body-type",
				luck: "Luck-type",
				happiness: "Joy-type"
			}
		}[locale][key];
	}
	//#endregion
	//#region src/core/types.ts
	var STAT_KEYS = [
		"appearance",
		"intelligence",
		"physique",
		"luck",
		"happiness"
	];
	//#endregion
	//#region src/minigame/mini-adapter.ts
	function resolveMiniGameApi() {
		const runtime = globalThis;
		const platformApi = runtime.wx ?? runtime.tt ?? runtime.qq ?? null;
		if (!platformApi) throw new Error("Missing mini-game platform API");
		return platformApi;
	}
	function resolveMiniGameStorage() {
		const runtime = globalThis;
		const candidates = [
			runtime.wx,
			runtime.tt,
			runtime.qq
		];
		for (const candidate of candidates) if (typeof candidate?.getStorageSync === "function" && typeof candidate.setStorageSync === "function" && typeof candidate.removeStorageSync === "function") return candidate;
		return null;
	}
	function createCanvasViewport(platformApi) {
		const canvas = platformApi.createCanvas();
		const ctx = canvas.getContext("2d");
		const systemInfo = platformApi.getSystemInfoSync ? platformApi.getSystemInfoSync() : {
			windowWidth: 390,
			windowHeight: 844,
			pixelRatio: 1
		};
		const width = systemInfo.windowWidth || 390;
		const height = systemInfo.windowHeight || 844;
		const dpr = systemInfo.pixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style = canvas.style || {};
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		ctx.scale(dpr, dpr);
		return {
			canvas,
			ctx,
			width,
			height,
			dpr
		};
	}
	function readViewportSize(platformApi, viewport) {
		const systemInfo = platformApi.getSystemInfoSync ? platformApi.getSystemInfoSync() : null;
		return {
			width: systemInfo?.windowWidth || viewport.width,
			height: systemInfo?.windowHeight || viewport.height
		};
	}
	function hitButton(buttons, x, y) {
		return buttons.find((button) => x >= button.x && x <= button.x + button.w && y >= button.y && y <= button.y + button.h);
	}
	function bindTouchButtons(platformApi, actions) {
		platformApi.onTouchStart((event) => {
			const touch = event.touches?.[0];
			if (!touch) return;
			actions.setActiveAction(hitButton(actions.currentButtons(), touch.clientX, touch.clientY)?.action ?? null);
			actions.redraw();
		});
		platformApi.onTouchEnd((event) => {
			const touch = event.changedTouches?.[0];
			if (!touch) return;
			const action = hitButton(actions.currentButtons(), touch.clientX, touch.clientY)?.action ?? null;
			const selected = actions.getActiveAction();
			actions.setActiveAction(null);
			if (selected && selected === action) actions.perform(selected);
			else actions.redraw();
		});
	}
	//#endregion
	//#region src/platform/runtime.ts
	function browserStorage() {
		const storage = globalThis["localStorage"];
		return typeof storage === "object" && storage !== null ? storage : null;
	}
	function readTextStorage(key) {
		const api = resolveMiniGameStorage();
		if (api?.getStorageSync) try {
			const value = api.getStorageSync(key);
			if (typeof value === "string") return value;
			if (value === void 0 || value === null || value === "") return null;
			return String(value);
		} catch {}
		try {
			return browserStorage()?.getItem?.(key) ?? null;
		} catch {
			return null;
		}
	}
	function writeTextStorage(key, value) {
		const api = resolveMiniGameStorage();
		if (api?.setStorageSync) try {
			api.setStorageSync(key, value);
			return;
		} catch {}
		try {
			browserStorage()?.setItem?.(key, value);
		} catch {}
	}
	function removeTextStorage(key) {
		const api = resolveMiniGameStorage();
		if (api?.removeStorageSync) try {
			api.removeStorageSync(key);
			return;
		} catch {}
		try {
			browserStorage()?.removeItem?.(key);
		} catch {}
	}
	function confirmAction(message) {
		const confirmFn = globalThis.confirm;
		return typeof confirmFn === "function" ? confirmFn(message) : true;
	}
	//#endregion
	//#region src/core/utils.ts
	var SAVE_KEY = "text-life.save.v1";
	function clamp(value, min, max) {
		return Math.max(min, Math.min(max, value));
	}
	function randInt(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}
	function pickOne(items) {
		return items[randInt(0, items.length - 1)];
	}
	function createEmptyStats() {
		return {
			appearance: 0,
			intelligence: 0,
			physique: 0,
			luck: 0,
			happiness: 0
		};
	}
	function cloneStats(stats) {
		return { ...stats };
	}
	function normalizeStats(stats) {
		const result = createEmptyStats();
		if (!stats) return result;
		for (const key of STAT_KEYS) {
			const value = stats[key];
			if (typeof value === "number" && Number.isFinite(value)) result[key] = clamp(Math.round(value), 0, 100);
		}
		return result;
	}
	var STAT_LABELS = {
		zh: {
			appearance: "颜值",
			intelligence: "智力",
			physique: "体魄",
			luck: "运气",
			happiness: "幸福"
		},
		en: {
			appearance: "Looks",
			intelligence: "Intellect",
			physique: "Body",
			luck: "Luck",
			happiness: "Joy"
		}
	};
	function formatStatDelta(delta, locale = "zh") {
		const parts = [];
		for (const key of STAT_KEYS) {
			const value = delta[key];
			if (typeof value === "number" && value !== 0) parts.push(`${statLabel(key, locale)}${value > 0 ? "+" : ""}${value}`);
		}
		return parts.length > 0 ? parts.join(" / ") : locale === "zh" ? "没有变化" : "No change";
	}
	function applyStatDelta(stats, delta) {
		for (const key of STAT_KEYS) {
			const change = delta[key];
			if (typeof change === "number" && change !== 0) stats[key] = clamp(Math.round(stats[key] + change), 0, 100);
		}
	}
	function statLabel(key, locale = "zh") {
		return STAT_LABELS[locale][key];
	}
	function highestStat(stats) {
		let winner = STAT_KEYS[0];
		let max = stats[winner];
		for (const key of STAT_KEYS) if (stats[key] > max) {
			winner = key;
			max = stats[key];
		}
		return winner;
	}
	function sumStats(stats) {
		return STAT_KEYS.reduce((total, key) => total + stats[key], 0);
	}
	function toJson(value) {
		return JSON.stringify(value);
	}
	function showLoadGameError(locale) {
		return confirmAction((locale ?? "zh") === "en" ? "Failed to load save data. Discard the corrupted save and start a new life? Cancel will keep the current save." : "读取存档失败。是否丢弃损坏存档并开始新人生？取消将保留当前存档。");
	}
	//#endregion
	//#region src/core/game.ts
	var BIRTHPLACES = [
		"滨海小城",
		"山城巷口",
		"北方老街",
		"江南雨镇",
		"边境小镇",
		"高原村落"
	];
	var FAMILIES = [
		"温和普通家庭",
		"忙碌双职工家庭",
		"热闹大家庭",
		"漂泊型家庭",
		"书香家庭",
		"务实工薪家庭"
	];
	var LEGACY_FACTOR = .18;
	var EVENT_RARITY_WEIGHT = {
		common: 1,
		rare: .45,
		epic: .16,
		legendary: .05
	};
	var LEGENDARY_EVENT_CHANCE = .005;
	var EPIC_EVENT_CHANCE = .05;
	var RARE_EVENT_CHANCE = .05;
	var HISTORY_LIMIT = 50;
	var LIFE_STAGES = [
		"childhood",
		"teen",
		"young",
		"middle",
		"elder"
	];
	var memorySave = null;
	function readSave() {
		return readTextStorage("text-life.save.v1") ?? memorySave;
	}
	function writeSave(raw) {
		memorySave = raw;
		writeTextStorage(SAVE_KEY, raw);
	}
	function removeSave() {
		memorySave = null;
		removeTextStorage(SAVE_KEY);
	}
	function stageOf(age) {
		if (age <= 12) return "childhood";
		if (age <= 17) return "teen";
		if (age <= 35) return "young";
		if (age <= 59) return "middle";
		return "elder";
	}
	function stageLabel(stage, locale = "zh") {
		return localizeStage(stage, locale);
	}
	function isRecord(value) {
		return typeof value === "object" && value !== null;
	}
	function isLifeStage(value) {
		return typeof value === "string" && LIFE_STAGES.includes(value);
	}
	function numberOr(value, fallback) {
		return typeof value === "number" && Number.isFinite(value) ? value : fallback;
	}
	function stringArray(value) {
		return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
	}
	function hydrateChallengeId(value) {
		return typeof value === "string" ? getChallengeById(value)?.id ?? null : null;
	}
	function hasChallengeStartHistory(history) {
		return history.some((entry) => entry.promptId === "fate-challenge");
	}
	function hydrateChallengeApplied(value, age, status, history) {
		return value === true || age > 0 || status !== "playing" || hasChallengeStartHistory(history);
	}
	function hydrateChallengeChoiceCount(value, history, challengeApplied) {
		if (typeof value === "number" && Number.isFinite(value)) return Math.max(0, Math.round(value));
		if (!challengeApplied) return 0;
		const startIndex = history.map((entry) => entry.promptId).lastIndexOf("fate-challenge");
		if (startIndex < 0) return 0;
		return history.slice(startIndex + 1).filter((entry) => ![
			"birth",
			"death",
			"rebirth",
			"fate-challenge"
		].includes(entry.promptId)).length;
	}
	function hydrateChallengeAchievementBaseline(value, achievements, challengeApplied) {
		if (!challengeApplied) return 0;
		if (typeof value === "number" && Number.isFinite(value)) return clamp(Math.round(value), 0, achievements.length);
		return achievements.length;
	}
	function hydrateStatDelta(value) {
		const delta = {};
		if (!isRecord(value)) return delta;
		for (const key of STAT_KEYS) {
			const change = value[key];
			if (typeof change === "number" && Number.isFinite(change)) delta[key] = Math.round(change);
		}
		return delta;
	}
	function hydratePromptChoice(value) {
		if (!isRecord(value) || typeof value.label !== "string" || typeof value.hint !== "string") return null;
		const choice = {
			label: value.label,
			hint: value.hint,
			effects: hydrateStatDelta(value.effects)
		};
		if (typeof value.labelEn === "string") choice.labelEn = value.labelEn;
		if (typeof value.hintEn === "string") choice.hintEn = value.hintEn;
		const addFlags = stringArray(value.addFlags);
		if (addFlags.length > 0) choice.addFlags = addFlags;
		const removeFlags = stringArray(value.removeFlags);
		if (removeFlags.length > 0) choice.removeFlags = removeFlags;
		if (typeof value.endLife === "string") choice.endLife = value.endLife;
		if (typeof value.careerId === "string") choice.careerId = value.careerId;
		return choice;
	}
	function hydratePrompt(value) {
		if (!isRecord(value) || value.kind !== "event" && value.kind !== "career" || !isLifeStage(value.stage)) return null;
		const choices = Array.isArray(value.choices) ? value.choices.map(hydratePromptChoice).filter((choice) => choice !== null) : [];
		if (choices.length === 0) return null;
		const prompt = {
			kind: value.kind,
			id: typeof value.id === "string" ? value.id : "loaded-prompt",
			title: typeof value.title === "string" ? value.title : "事件",
			text: typeof value.text === "string" ? value.text : "",
			stage: value.stage,
			source: typeof value.source === "string" ? value.source : "loaded",
			tags: stringArray(value.tags),
			choices
		};
		if (typeof value.titleEn === "string") prompt.titleEn = value.titleEn;
		if (typeof value.textEn === "string") prompt.textEn = value.textEn;
		return prompt;
	}
	function hydrateHistoryEntry(value) {
		if (!isRecord(value)) return null;
		const age = Math.max(0, Math.round(numberOr(value.age, 0)));
		const entry = {
			age,
			stage: isLifeStage(value.stage) ? value.stage : stageOf(age),
			promptId: typeof value.promptId === "string" ? value.promptId : "loaded-history",
			title: typeof value.title === "string" ? value.title : "记录",
			text: typeof value.text === "string" ? value.text : "",
			deltaText: typeof value.deltaText === "string" ? value.deltaText : "没有变化"
		};
		if (typeof value.titleEn === "string") entry.titleEn = value.titleEn;
		if (typeof value.textEn === "string") entry.textEn = value.textEn;
		if (typeof value.choice === "string") entry.choice = value.choice;
		if (typeof value.choiceEn === "string") entry.choiceEn = value.choiceEn;
		if (typeof value.deltaTextEn === "string") entry.deltaTextEn = value.deltaTextEn;
		return entry;
	}
	function hydrateHistory(value) {
		return Array.isArray(value) ? value.map(hydrateHistoryEntry).filter((entry) => entry !== null).slice(-HISTORY_LIMIT) : [];
	}
	function hydrateDeath(value) {
		if (!isRecord(value)) return null;
		const score = Math.round(numberOr(value.score, 0));
		const challengeId = hydrateChallengeId(value.challengeId);
		const challenge = getChallengeById(challengeId);
		const challengeTotalGoals = Math.max(0, Math.round(numberOr(value.challengeTotalGoals, challenge?.goals.length ?? 0)));
		const challengeCompletedGoals = clamp(Math.round(numberOr(value.challengeCompletedGoals, 0)), 0, challengeTotalGoals);
		return {
			cause: typeof value.cause === "string" ? value.cause : "命运终止",
			score,
			rank: typeof value.rank === "string" ? value.rank : rankFromScore(score),
			achievements: stringArray(value.achievements),
			careerName: typeof value.careerName === "string" ? value.careerName : "未选择",
			careerNameEn: typeof value.careerNameEn === "string" ? value.careerNameEn : "Not chosen",
			age: Math.max(0, Math.round(numberOr(value.age, 0))),
			stats: normalizeStats(isRecord(value.stats) ? value.stats : null),
			legacyBonus: normalizeStats(isRecord(value.legacyBonus) ? value.legacyBonus : null),
			challengeId,
			challengeName: typeof value.challengeName === "string" ? value.challengeName : challenge?.name ?? "自由人生",
			challengeNameEn: typeof value.challengeNameEn === "string" ? value.challengeNameEn : challenge?.nameEn ?? "Free Life",
			challengeBadge: typeof value.challengeBadge === "string" ? value.challengeBadge : challenge?.badge ?? "自由人生",
			challengeBadgeEn: typeof value.challengeBadgeEn === "string" ? value.challengeBadgeEn : challenge?.badgeEn ?? "Free Life",
			challengeCompletedGoals,
			challengeTotalGoals,
			challengeCompletion: clamp(Math.round(numberOr(value.challengeCompletion, 0)), 0, 100),
			badges: stringArray(value.badges)
		};
	}
	function syncDeathChallengeSummary(state, death) {
		const challengeProgress = getChallengeProgress(state);
		death.challengeId = challengeProgress?.challenge.id ?? null;
		death.challengeName = challengeProgress?.challenge.name ?? "自由人生";
		death.challengeNameEn = challengeProgress?.challenge.nameEn ?? "Free Life";
		death.challengeBadge = challengeProgress?.challenge.badge ?? "";
		death.challengeBadgeEn = challengeProgress?.challenge.badgeEn ?? "";
		death.challengeCompletedGoals = challengeProgress?.completed ?? 0;
		death.challengeTotalGoals = challengeProgress?.total ?? 0;
		death.challengeCompletion = challengeProgress?.completion ?? 0;
		death.badges = getSettlementBadgeIds(state, death);
		return death;
	}
	function limitHistory(entries) {
		return entries.slice(-HISTORY_LIMIT);
	}
	function createBaseStats(legacyBonus) {
		const stats = createEmptyStats();
		for (const key of STAT_KEYS) stats[key] = clamp(randInt(28, 64) + legacyBonus[key], 0, 100);
		const dominant = highestStat(stats);
		stats[dominant] = clamp(stats[dominant] + randInt(3, 8), 0, 100);
		return stats;
	}
	function createBirthText(state, locale = "zh") {
		if (locale === "en") {
			const legacyText = sumStats(state.legacyBonus) > 0 ? "You are born with echoes from a past life." : "You arrive with a clean first page.";
			return `Born in ${localizeBirthplace(state.birthplace, "en")}, into a ${localizeFamily(state.family, "en")}. ${legacyText} Your talent leans toward ${localizeTalent(state.talent, "en")}.`;
		}
		const legacyText = sumStats(state.legacyBonus) > 0 ? "你带着前世残响出生。" : "你干干净净地来到这里。";
		return `出生在${state.birthplace}，来自${state.family}。${legacyText} 天赋更偏向${state.talent}。`;
	}
	function createHistoryEntry(age, stage, promptId, title, text, choice, deltaText = "没有变化", titleEn, textEn, choiceEn, deltaTextEn = "No change") {
		return {
			age,
			stage,
			promptId,
			title,
			titleEn,
			text,
			textEn,
			choice,
			choiceEn,
			deltaText,
			deltaTextEn
		};
	}
	function listCareers() {
		return CAREERS;
	}
	function uniqueFlags(flags) {
		return [...new Set(flags)];
	}
	function careerById(careerId) {
		return listCareers().find((career) => career.id === careerId) ?? null;
	}
	function promptFromCareer(state) {
		const choices = listCareers().map((career) => ({
			label: career.name,
			labelEn: career.nameEn,
			hint: career.desc,
			hintEn: career.descEn,
			effects: career.entryBonus,
			addFlags: career.tags,
			careerId: career.id
		}));
		return {
			kind: "career",
			id: "career-choice",
			title: "十八岁，选择职业",
			titleEn: "Eighteen: Choose a Career",
			text: "成年不是终点，是方向盘第一次握到自己手里。",
			textEn: "Adulthood is not the destination. It is the first time the steering wheel is truly in your hands.",
			stage: stageOf(state.age),
			source: "milestone",
			tags: ["career"],
			choices
		};
	}
	function resolveEventText(eventId, state, locale = "zh") {
		const event = EVENT_POOL.find((item) => item.id === eventId);
		if (!event) return locale === "zh" ? "命运翻到新的一页。" : "Fate turns to a new page.";
		const text = event.text(state, locale);
		return locale === "zh" ? text : event.textEn ?? localizeEventText(eventId, text, locale);
	}
	function promptFromEvent(eventId, state) {
		const event = EVENT_POOL.find((item) => item.id === eventId);
		if (!event) return {
			kind: "event",
			id: "fallback",
			title: "平静的一年",
			titleEn: "A Quiet Year",
			text: "这一年没有特别大的波澜。",
			textEn: "This year passes without major waves.",
			stage: stageOf(state.age),
			source: "random",
			tags: [],
			choices: [{
				label: "继续",
				labelEn: "Continue",
				hint: "平稳推进。",
				hintEn: "Move forward steadily.",
				effects: {}
			}, {
				label: "默默记住",
				labelEn: "Remember quietly",
				hint: "把时间收进口袋。",
				hintEn: "Put this year in your pocket.",
				effects: {}
			}]
		};
		return {
			kind: "event",
			id: event.id,
			title: event.title,
			titleEn: event.titleEn ?? localizeEventTitle(event.id, event.title, "en"),
			text: resolveEventText(event.id, state),
			textEn: resolveEventText(event.id, state, "en"),
			stage: stageOf(state.age),
			source: "random",
			tags: event.tags,
			choices: event.choices.map((choice, index) => {
				const enChoice = localizeEventChoice(event.id, index, choice.label, choice.hint, "en");
				return {
					label: choice.label,
					labelEn: enChoice.label,
					hint: choice.hint,
					hintEn: enChoice.hint,
					effects: choice.effects,
					addFlags: choice.addFlags,
					removeFlags: choice.removeFlags,
					endLife: choice.endLife,
					careerId: choice.careerId
				};
			})
		};
	}
	function isEventEligible(event, state) {
		if (!event.stages.includes(stageOf(state.age))) return false;
		if (typeof event.minAge === "number" && state.age < event.minAge) return false;
		if (typeof event.maxAge === "number" && state.age > event.maxAge) return false;
		if (event.unique && state.history.some((entry) => entry.promptId === event.id)) return false;
		if (state.history[state.history.length - 1]?.promptId === event.id) return false;
		return true;
	}
	function eventWeight(eventId, state) {
		const event = EVENT_POOL.find((item) => item.id === eventId);
		if (!event || !isEventEligible(event, state)) return 0;
		let weight = event.baseWeight;
		for (const tag of event.tags) {
			if (tag === "study") weight += state.stats.intelligence / 24;
			if (tag === "sport" || tag === "physique") weight += state.stats.physique / 24;
			if (tag === "art") weight += state.stats.appearance / 28;
			if (tag === "happiness" || tag === "warm" || tag === "family") weight += state.stats.happiness / 30;
			if (tag === "luck" || tag === "risk") weight += state.stats.luck / 30;
			if (state.flags.includes(tag)) weight += 2.5;
			if (careerById(state.careerId)?.tags.includes(tag)) weight += 1.8;
		}
		if (state.age >= 60) weight += event.stages.includes("elder") ? 2 : 0;
		weight *= EVENT_RARITY_WEIGHT[event.rarity ?? "common"];
		return Math.max(.05, weight);
	}
	function pickWeightedEvent(events, state) {
		const weights = events.map((event) => eventWeight(event.id, state));
		const total = weights.reduce((sum, value) => sum + value, 0);
		if (total <= 0) return events[0]?.id ?? "fallback";
		let cursor = Math.random() * total;
		for (let index = 0; index < events.length; index += 1) {
			cursor -= weights[index];
			if (cursor <= 0) return events[index].id;
		}
		return events[events.length - 1]?.id ?? "fallback";
	}
	function pickEventId(state) {
		const candidates = EVENT_POOL.filter((event) => isEventEligible(event, state));
		if (candidates.length === 0) return "fallback";
		const legendaryCandidates = candidates.filter((event) => event.rarity === "legendary");
		if (Math.random() < LEGENDARY_EVENT_CHANCE && legendaryCandidates.length > 0) return pickWeightedEvent(legendaryCandidates, state);
		const epicCandidates = candidates.filter((event) => event.rarity === "epic");
		if (Math.random() < EPIC_EVENT_CHANCE && epicCandidates.length > 0) return pickWeightedEvent(epicCandidates, state);
		const rareCandidates = candidates.filter((event) => event.rarity === "rare");
		if (Math.random() < RARE_EVENT_CHANCE && rareCandidates.length > 0) return pickWeightedEvent(rareCandidates, state);
		const regularCandidates = candidates.filter((event) => event.rarity !== "rare" && event.rarity !== "epic" && event.rarity !== "legendary");
		return pickWeightedEvent(regularCandidates.length > 0 ? regularCandidates : candidates, state);
	}
	function passiveGrowth(state) {
		const career = careerById(state.careerId);
		if (state.age <= 12) applyStatDelta(state.stats, {
			intelligence: randInt(0, 2),
			physique: randInt(0, 2),
			happiness: randInt(0, 2)
		});
		else if (state.age <= 17) applyStatDelta(state.stats, {
			intelligence: randInt(0, 2),
			appearance: randInt(0, 2),
			luck: randInt(-1, 1)
		});
		else if (state.age <= 35) applyStatDelta(state.stats, {
			intelligence: randInt(0, 1),
			physique: randInt(0, 1),
			happiness: randInt(-1, 1)
		});
		else if (state.age <= 59) applyStatDelta(state.stats, {
			intelligence: randInt(0, 1),
			physique: randInt(-1, 1),
			happiness: randInt(-1, 1),
			appearance: randInt(-1, 0)
		});
		else applyStatDelta(state.stats, {
			physique: randInt(-2, 0),
			appearance: randInt(-1, 0),
			happiness: randInt(-1, 1)
		});
		if (career && state.age >= 18) {
			const factor = Math.max(.2, 1 - state.age * .01);
			const yearlyBonus = {};
			for (const key of STAT_KEYS) {
				const value = career.yearlyBonus[key];
				if (typeof value === "number") yearlyBonus[key] = value * factor;
			}
			applyStatDelta(state.stats, yearlyBonus);
		}
	}
	function addFlags(flags, extra) {
		if (!extra || extra.length === 0) return flags;
		return uniqueFlags([...flags, ...extra]);
	}
	function removeFlags(flags, removed) {
		if (!removed || removed.length === 0) return flags;
		return flags.filter((flag) => !removed.includes(flag));
	}
	function applyPromptChoice(state, choice) {
		applyStatDelta(state.stats, choice.effects);
		state.flags = addFlags(state.flags, choice.addFlags);
		state.flags = removeFlags(state.flags, choice.removeFlags);
		if (choice.careerId) state.careerId = choice.careerId;
	}
	function ensureAwards(state) {
		const achieved = new Set(state.achievements);
		for (const achievement of ACHIEVEMENTS) if (achievement.test(state)) achieved.add(achievement.id);
		state.achievements = [...achieved];
	}
	function applyChallengeStart(state) {
		if (state.challengeApplied) return;
		state.challengeChoiceCount = 0;
		state.challengeAchievementBaseline = state.achievements.length;
		const challenge = getChallengeById(state.challengeId);
		if (challenge) {
			applyStatDelta(state.stats, challenge.initialEffects);
			state.flags = addFlags(state.flags, challenge.startingFlags);
			state.history.push(createHistoryEntry(state.age, stageOf(state.age), "fate-challenge", "命运挑战", `你选择以「${challenge.name}」开局，命运目标已经锁定。`, challenge.badge, formatStatDelta(challenge.initialEffects), "Fate Challenge", `You begin with "${challenge.nameEn}". Its goals are now locked in.`, challenge.badgeEn, formatStatDelta(challenge.initialEffects, "en")));
			state.history = limitHistory(state.history);
		}
		state.challengeApplied = true;
	}
	function rankFromScore(score) {
		if (score >= 1200) return "传奇";
		if (score >= 900) return "耀眼";
		if (score >= 650) return "稳健";
		if (score >= 420) return "普通";
		return "平凡";
	}
	function summaryFromState(state, cause) {
		const career = careerById(state.careerId);
		const challengeProgress = getChallengeProgress(state);
		const score = Math.round(state.age * 6 + sumStats(state.stats) + state.achievements.length * 42 + (career ? 36 : 0));
		const summary = {
			cause,
			score,
			rank: rankFromScore(score),
			achievements: [...state.achievements],
			careerName: career?.name ?? "未选择",
			careerNameEn: career?.nameEn ?? "Not chosen",
			age: state.age,
			stats: cloneStats(state.stats),
			legacyBonus: legacyFromStats(state.stats),
			challengeId: challengeProgress?.challenge.id ?? null,
			challengeName: challengeProgress?.challenge.name ?? "自由人生",
			challengeNameEn: challengeProgress?.challenge.nameEn ?? "Free Life",
			challengeBadge: challengeProgress?.challenge.badge ?? "自由人生",
			challengeBadgeEn: challengeProgress?.challenge.badgeEn ?? "Free Life",
			challengeCompletedGoals: challengeProgress?.completed ?? 0,
			challengeTotalGoals: challengeProgress?.total ?? 0,
			challengeCompletion: challengeProgress?.completion ?? 0,
			badges: []
		};
		summary.badges = getSettlementBadgeIds(state, summary);
		return summary;
	}
	function naturalCause(state) {
		if (state.age > 100) return "寿终正寝";
		if (state.stats.physique <= 5) return "身体过载";
		return "命运终止";
	}
	function finalizeDeath(state, cause) {
		ensureAwards(state);
		state.status = "death";
		state.pending = null;
		state.death = summaryFromState(state, cause);
		state.history.push(createHistoryEntry(state.age, stageOf(state.age), "death", "人生结算", `你在${state.age}岁时结束这段人生，原因是${cause}。`, "结算", `评分 ${state.death.score}，评级 ${state.death.rank}`, "Life Summary", `Your life ends at age ${state.age} because of ${localizeCause(cause, "en")}.`, "Summary", `Score ${state.death.score}, rank ${localizeRank(state.death.rank, "en")}`));
		state.history = limitHistory(state.history);
	}
	function legacyFromStats(stats) {
		const bonus = createEmptyStats();
		for (const key of STAT_KEYS) bonus[key] = clamp(Math.floor(stats[key] * LEGACY_FACTOR), 0, 12);
		return bonus;
	}
	function nextLife(state) {
		const bonus = legacyFromStats(state.stats);
		return createNewGame(state.generation + 1, bonus, state.locale);
	}
	function createNewGame(generation = 1, legacyBonus = createEmptyStats(), locale = "zh", persist = true) {
		const stats = createBaseStats(legacyBonus);
		const dominant = highestStat(stats);
		const talent = statTypeFromKey(dominant, "zh");
		const birthplace = pickOne(BIRTHPLACES) ?? BIRTHPLACES[0];
		const family = pickOne(FAMILIES) ?? FAMILIES[0];
		const state = {
			version: 1,
			locale,
			generation,
			age: 0,
			stats,
			legacyBonus: normalizeStats(legacyBonus),
			birthplace,
			family,
			talent,
			careerId: null,
			challengeId: null,
			challengeApplied: false,
			challengeChoiceCount: 0,
			challengeAchievementBaseline: 0,
			flags: [dominant, talent],
			history: [],
			achievements: [],
			status: "playing",
			pending: null,
			death: null
		};
		state.history.push(createHistoryEntry(0, "childhood", "birth", "诞生", createBirthText(state), "出生", "先天属性已生成", "Birth", createBirthText({
			...state,
			talent: statTypeFromKey(dominant, "en")
		}, "en"), "Born", "Innate stats generated"));
		ensureAwards(state);
		if (persist) saveGame(state);
		return state;
	}
	function loadGame() {
		const raw = readSave();
		if (!raw) return null;
		try {
			const parsed = JSON.parse(raw);
			const locale = parsed.locale === "en" ? "en" : "zh";
			if (parsed.version !== 1) {
				if (showLoadGameError(locale)) {
					clearSave();
					return null;
				}
				return "blocked";
			}
			const stats = normalizeStats(parsed.stats);
			const age = typeof parsed.age === "number" ? parsed.age : 0;
			const fallbackTalent = statTypeFromKey(highestStat(stats), "zh");
			let status = parsed.status === "prompt" || parsed.status === "death" ? parsed.status : "playing";
			const pending = status === "prompt" ? hydratePrompt(parsed.pending) : null;
			const death = status === "death" ? hydrateDeath(parsed.death) : null;
			if (status === "prompt" && !pending) status = "playing";
			if (status === "death" && !death) status = "playing";
			const history = hydrateHistory(parsed.history);
			const achievements = Array.isArray(parsed.achievements) ? parsed.achievements.filter((id) => typeof id === "string") : [];
			const challengeApplied = hydrateChallengeApplied(parsed.challengeApplied, age, status, history);
			const state = {
				version: 1,
				locale,
				generation: typeof parsed.generation === "number" ? parsed.generation : 1,
				age,
				stats,
				legacyBonus: normalizeStats(parsed.legacyBonus),
				birthplace: typeof parsed.birthplace === "string" ? parsed.birthplace : pickOne(BIRTHPLACES) ?? BIRTHPLACES[0],
				family: typeof parsed.family === "string" ? parsed.family : pickOne(FAMILIES) ?? FAMILIES[0],
				talent: typeof parsed.talent === "string" && parsed.talent !== "未知型" ? parsed.talent : fallbackTalent,
				careerId: typeof parsed.careerId === "string" ? parsed.careerId : null,
				challengeId: hydrateChallengeId(parsed.challengeId),
				challengeApplied,
				challengeChoiceCount: hydrateChallengeChoiceCount(parsed.challengeChoiceCount, history, challengeApplied),
				challengeAchievementBaseline: hydrateChallengeAchievementBaseline(parsed.challengeAchievementBaseline, achievements, challengeApplied),
				flags: Array.isArray(parsed.flags) ? parsed.flags.filter((flag) => typeof flag === "string") : [],
				history,
				achievements,
				status,
				pending: status === "prompt" ? pending : null,
				death: status === "death" ? death : null
			};
			if (state.history.length === 0) state.history.push(createHistoryEntry(0, "childhood", "birth", "诞生", createBirthText(state), "出生", "先天属性已生成", "Birth", createBirthText(state, "en"), "Born", "Innate stats generated"));
			state.history = limitHistory(state.history);
			ensureAwards(state);
			if (state.death) syncDeathChallengeSummary(state, state.death);
			return state;
		} catch {
			if (showLoadGameError()) {
				clearSave();
				return null;
			}
			return "blocked";
		}
	}
	function saveGame(state) {
		writeSave(toJson(state));
	}
	function clearSave() {
		removeSave();
	}
	function advanceYear(state) {
		if (state.status !== "playing" || state.pending) return state;
		applyChallengeStart(state);
		state.age += 1;
		passiveGrowth(state);
		ensureAwards(state);
		if (state.age === 18 && !state.careerId) {
			state.pending = promptFromCareer(state);
			state.status = "prompt";
			saveGame(state);
			return state;
		}
		state.pending = promptFromEvent(pickEventId(state), state);
		state.status = "prompt";
		saveGame(state);
		return state;
	}
	function resolvePrompt(state, choiceIndex) {
		if (state.status !== "prompt" || !state.pending) return state;
		const choice = state.pending.choices[choiceIndex];
		if (!choice) return state;
		const isCareerPrompt = state.pending.kind === "career";
		if (isCareerPrompt) {
			const career = careerById(choice.careerId ?? null);
			if (career) {
				state.careerId = career.id;
				applyStatDelta(state.stats, career.entryBonus);
				state.flags = uniqueFlags([...state.flags, ...career.tags]);
			}
		} else applyPromptChoice(state, choice);
		const deltaText = isCareerPrompt ? formatStatDelta(careerById(choice.careerId ?? null)?.entryBonus ?? {}) : formatStatDelta(choice.effects);
		state.history.push(createHistoryEntry(state.age, state.pending.stage, state.pending.id, state.pending.title, state.pending.text, choice.label, deltaText, state.pending.titleEn, state.pending.textEn, choice.labelEn, isCareerPrompt ? formatStatDelta(careerById(choice.careerId ?? null)?.entryBonus ?? {}, "en") : formatStatDelta(choice.effects, "en")));
		state.history = limitHistory(state.history);
		if (state.challengeApplied) state.challengeChoiceCount += 1;
		if (choice.endLife) finalizeDeath(state, choice.endLife);
		else if (state.age > 100 || state.stats.physique <= 5) finalizeDeath(state, naturalCause(state));
		state.pending = null;
		state.status = state.death ? "death" : "playing";
		ensureAwards(state);
		saveGame(state);
		return state;
	}
	function rebirth(state) {
		if (state.status !== "death") return state;
		const next = nextLife(state);
		next.history.push(createHistoryEntry(next.age, "childhood", "rebirth", "转世", "旧的一生已经远去，新的一生重新开场。", "重开", `继承 ${formatStatDelta(next.legacyBonus)}`, "Rebirth", "The old life has faded. A new one opens again.", "Restart", `Inherited ${formatStatDelta(next.legacyBonus, "en")}`));
		next.history = limitHistory(next.history);
		saveGame(next);
		return next;
	}
	function resetGame(locale = "zh") {
		const state = createNewGame(1, createEmptyStats(), locale);
		saveGame(state);
		return state;
	}
	function getCareerName(careerId, locale = "zh") {
		const career = careerById(careerId);
		if (!career) return locale === "zh" ? "未选择" : "Not chosen";
		return locale === "zh" ? career.name : career.nameEn;
	}
	function getStage(age, locale = "zh") {
		return stageLabel(stageOf(age), locale);
	}
	//#endregion
	//#region src/minigame/life-poc.ts
	var platformApi = resolveMiniGameApi();
	var viewport = createCanvasViewport(platformApi);
	var ctx = viewport.ctx;
	var width = viewport.width;
	var height = viewport.height;
	var state = initializeState();
	var buttons = [];
	var activeAction = null;
	function initializeState() {
		const loaded = loadGame();
		return loaded && loaded !== "blocked" ? loaded : createNewGame();
	}
	function color(value) {
		ctx.fillStyle = value;
	}
	function stroke(value) {
		ctx.strokeStyle = value;
	}
	function drawText(value, x, y, size, fill, weight = 400) {
		color(fill);
		ctx.font = `${weight} ${size}px sans-serif`;
		ctx.fillText(value, x, y);
	}
	function clear() {
		color("#0f172a");
		ctx.fillRect(0, 0, width, height);
	}
	function roundedRect(x, y, w, h, r) {
		const radius = Math.min(r, w / 2, h / 2);
		ctx.moveTo(x + radius, y);
		ctx.lineTo(x + w - radius, y);
		ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
		ctx.lineTo(x + w, y + h - radius);
		ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
		ctx.lineTo(x + radius, y + h);
		ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
		ctx.lineTo(x, y + radius);
		ctx.quadraticCurveTo(x, y, x + radius, y);
	}
	function wrapText(value, x, y, maxWidth, lineHeight, maxLines, fill = "#cbd5e1") {
		let line = "";
		let lineCount = 0;
		for (const char of value) {
			const testLine = line + char;
			if (ctx.measureText(testLine).width > maxWidth && line) {
				drawText(line, x, y + lineCount * lineHeight, 15, fill);
				line = char;
				lineCount += 1;
				if (lineCount >= maxLines) return;
			} else line = testLine;
		}
		if (line && lineCount < maxLines) drawText(line, x, y + lineCount * lineHeight, 15, fill);
	}
	function statColor(key) {
		if (key === "happiness") return "#facc15";
		if (key === "physique") return "#fb7185";
		if (key === "intelligence") return "#38bdf8";
		if (key === "appearance") return "#c084fc";
		return "#22c55e";
	}
	function drawStats() {
		STAT_KEYS.forEach((key, index) => {
			const y = 196 + index * 34;
			drawText(statLabel(key, state.locale), 28, y, 14, "#94a3b8");
			color("#1e293b");
			ctx.fillRect(94, y - 12, width - 142, 12);
			color(statColor(key));
			ctx.fillRect(94, y - 12, (width - 142) * state.stats[key] / 100, 12);
			drawText(String(state.stats[key]), width - 38, y, 13, "#e2e8f0");
		});
	}
	function drawButton(button) {
		color(activeAction === button.action ? "#7dd3fc" : button.primary ? "#22c55e" : "#1e293b");
		stroke(button.primary ? "#86efac" : "#475569");
		ctx.lineWidth = 1;
		ctx.beginPath();
		roundedRect(button.x, button.y, button.w, button.h, 10);
		ctx.fill();
		ctx.stroke();
		ctx.textAlign = "center";
		drawText(button.label, button.x + button.w / 2, button.y + button.h / 2 + 6, 15, button.primary ? "#052e16" : "#e2e8f0", 700);
		ctx.textAlign = "left";
	}
	function pushButton(action, x, y, w, h, label, primary = false) {
		buttons.push({
			action,
			x,
			y,
			w,
			h,
			label,
			primary
		});
	}
	function drawPrompt() {
		const prompt = state.pending;
		if (!prompt) return;
		const title = state.locale === "en" ? prompt.titleEn ?? prompt.title : prompt.title;
		const body = state.locale === "en" ? prompt.textEn ?? prompt.text : prompt.text;
		drawText(title, 28, 402, 18, "#f8fafc", 700);
		wrapText(body, 28, 432, width - 56, 20, 3);
		prompt.choices.slice(0, 3).forEach((choice, index) => {
			const label = state.locale === "en" ? choice.labelEn ?? choice.label : choice.label;
			pushButton(`choice:${index}`, 28, height - 224 + index * 52, width - 56, 44, label, index === 0);
		});
	}
	function drawHistory() {
		const history = state.history.slice(-3).reverse();
		drawText(state.locale === "en" ? "Recent" : "最近记录", 28, 402, 18, "#f8fafc", 700);
		history.forEach((entry, index) => {
			wrapText(state.locale === "en" ? entry.textEn ?? entry.text : entry.text, 28, 436 + index * 46, width - 56, 20, 2);
		});
	}
	function drawDeath() {
		const death = state.death;
		if (!death) return;
		drawText(state.locale === "en" ? "Life Summary" : "人生结算", 28, 402, 18, "#f8fafc", 700);
		drawText(`${state.locale === "en" ? "Score" : "评分"} ${death.score}`, 28, 438, 24, "#facc15", 800);
		drawText(`${state.locale === "en" ? "Rank" : "评级"} ${state.locale === "en" ? death.rank : death.rank}`, 28, 474, 16, "#e2e8f0", 700);
		wrapText(state.locale === "en" ? death.cause : `原因：${death.cause}`, 28, 508, width - 56, 20, 2);
	}
	function drawActions() {
		if (state.status === "prompt" && state.pending) {
			drawPrompt();
			return;
		}
		if (state.status === "death") {
			drawDeath();
			pushButton("rebirth", 28, height - 86, width - 168, 48, state.locale === "en" ? "Rebirth" : "转世", true);
			pushButton("reset", width - 124, height - 82, 96, 40, state.locale === "en" ? "New" : "重开");
			return;
		}
		drawHistory();
		pushButton("advance", 28, height - 86, width - 168, 48, state.locale === "en" ? "Advance Year" : "度过一年", true);
		pushButton("reset", width - 124, height - 82, 96, 40, state.locale === "en" ? "New" : "重开");
	}
	function draw() {
		const size = readViewportSize(platformApi, viewport);
		width = size.width;
		height = size.height;
		buttons = [];
		clear();
		drawText(state.locale === "en" ? "Text Life" : "文字人生", 28, 54, 28, "#f8fafc", 800);
		drawText("core-backed mini PoC", 28, 82, 14, "#7dd3fc");
		drawText(`${state.locale === "en" ? "Generation" : "第"} ${state.generation} ${state.locale === "en" ? "" : "世"}`, 28, 124, 16, "#cbd5e1");
		drawText(`${state.age} ${state.locale === "en" ? "yrs" : "岁"}`, 28, 164, 42, "#facc15", 800);
		drawText(getStage(state.age, state.locale), width - 112, 124, 15, "#94a3b8", 700);
		drawText(getCareerName(state.careerId, state.locale), width - 132, 160, 15, "#86efac", 700);
		drawStats();
		drawActions();
		buttons.forEach(drawButton);
	}
	function perform(action) {
		if (action === "advance") state = advanceYear(state);
		else if (action === "reset") state = resetGame(state.locale);
		else if (action === "rebirth") state = rebirth(state);
		else if (action.startsWith("choice:")) state = resolvePrompt(state, Number(action.split(":")[1]));
		draw();
	}
	bindTouchButtons(platformApi, {
		currentButtons: () => buttons,
		setActiveAction: (action) => {
			activeAction = action;
		},
		getActiveAction: () => activeAction,
		redraw: draw,
		perform
	});
	platformApi.onShow(() => draw());
	platformApi.onHide(() => {
		draw();
	});
	draw();
	//#endregion
})();
