main.floors.base_8=
{
    "floorId": "base_8",
    "title": "地下  8F",
    "name": "-8",
    "canFlyTo": true,
    "canUseQuickShop": true,
    "defaultGround": "ground",
    "images": [],
    "item_ratio": 4,
    "map": [
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1],
    [  1, 88,  0, 83,370,  0,  0,  0,224, 81,  0, 87,  1],
    [  1,  0,  0,  1,  0,122, 21,  0,  0,  1,  0,  0,  1],
    [  1,370,  1,  1,  1,  1,  1, 81,  1,  1,  1, 81,  1],
    [  1,  0,  0,224,224,  0,  1,  0,  1, 21,  1,  0,  1],
    [  1,  1,  0,  1,  1, 82,  1,389,  1, 21,  1,  0,  1],
    [  1,  0,  0,390, 82, 82,  1,370,  1, 21,  1,224,  1],
    [  1,390, 40,  0,  1,  1,  1, 21,  1,  0,227,  0,  1],
    [  1,  0,  0,390,  1, 28, 27, 31,  1,  1,  1, 82,  1],
    [  1,  1, 85,  1,  1,  1,  1,  1,  1, 21,  0,227,  1],
    [  1,222,  0,222,  1,  0,  0,  0,  1,  0,224,  0,  1],
    [  1,  0,  0,  0, 81,389,  0,224, 81,232,  0, 32,  1],
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1]
],
    "firstArrive": [],
    "events": {
        "10,1": [
            {
                "type": "hide",
                "loc": [
                    [
                        11,
                        2
                    ]
                ],
                "time": 0
            },
            {
                "type": "hide",
                "loc": [
                    [
                        10,
                        1
                    ]
                ],
                "time": 0
            }
        ],
        "11,2": [
            {
                "type": "hide",
                "loc": [
                    [
                        11,
                        2
                    ]
                ],
                "time": 0
            },
            {
                "type": "hide",
                "loc": [
                    [
                        10,
                        1
                    ]
                ],
                "time": 0
            }
        ],
        "2,5": [
            {
                "type": "setValue",
                "name": "flag:base8Secret",
                "value": "1"
            }
        ],
        "3,6": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "data": []
        },
        "1,7": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "data": []
        },
        "3,8": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "data": []
        },
        "5,2": [
            {
                "type": "while",
                "condition": "true",
                "data": [
                    {
                        "type": "choices",
                        "text": "\t[商人,woman]我有许多黄钥匙，100个金币一把，你要吗？",
                        "choices": [
                            {
                                "text": "我太需要了",
                                "action": [
                                    {
                                        "type": "if",
                                        "condition": "status:money>=100",
                                        "true": [
                                            {
                                                "type": "setValue",
                                                "name": "status:money",
                                                "value": "status:money-100"
                                            },
                                            {
                                                "type": "setValue",
                                                "name": "item:yellowKey",
                                                "value": "item:yellowKey+1"
                                            },
                                            {
                                                "type": "playSound",
                                                "name": "shop.mp3"
                                            }
                                        ],
                                        "false": [
                                            {
                                                "type": "tip",
                                                "text": "你的金币不足100枚，无法交易！"
                                            }
                                        ]
                                    }
                                ]
                            },
                            {
                                "text": "下次再说",
                                "action": [
                                    {
                                        "type": "break"
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    },
    "changeFloor": {
        "11,1": {
            "floorId": "base_7",
            "stair": "downFloor"
        },
        "1,1": {
            "floorId": "base_9",
            "stair": "upFloor"
        }
    },
    "afterBattle": {
        "3,6": [
            {
                "type": "insert",
                "loc": [
                    1,
                    7
                ],
                "which": "afterBattle"
            }
        ],
        "3,8": [
            {
                "type": "insert",
                "loc": [
                    1,
                    7
                ],
                "which": "afterBattle"
            }
        ],
        "1,7": [
            {
                "type": "if",
                "condition": "!core.enemyExists(3,6)&&!core.enemyExists(1,7)&&!core.enemyExists(3,8)",
                "true": [
                    {
                        "type": "if",
                        "condition": "flag:base8ShieldTop==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    2,
                                    5
                                ]
                            }
                        ],
                        "false": []
                    },
                    {
                        "type": "if",
                        "condition": "flag:base8ShieldRight>=1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    4,
                                    6
                                ]
                            }
                        ],
                        "false": []
                    },
                    {
                        "type": "if",
                        "condition": "flag:base8ShieldBottom==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    2,
                                    9
                                ]
                            }
                        ],
                        "false": []
                    }
                ],
                "false": []
            }
        ],
        "1,10": [
            {
                "type": "if",
                "condition": "flag:guardB8>=1",
                "true": [
                    {
                        "type": "openDoor",
                        "loc": [
                            2,
                            9
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "addValue",
                        "name": "flag:guardB8",
                        "value": "1"
                    }
                ]
            }
        ],
        "3,10": [
            {
                "type": "if",
                "condition": "flag:guardB8>=1",
                "true": [
                    {
                        "type": "openDoor",
                        "loc": [
                            2,
                            9
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "addValue",
                        "name": "flag:guardB8",
                        "value": "1"
                    }
                ]
            }
        ]
    },
    "afterGetItem": {
        "2,7": [
            {
                "type": "if",
                "condition": "core.getBlockId(2,5)==null || core.getBlockId(2,5)=='none'",
                "true": [
                    {
                        "type": "if",
                        "condition": "flag:base8Secret==1",
                        "true": [
                            {
                                "type": "setBlock",
                                "number": "yellowWall",
                                "loc": [
                                    [
                                        2,
                                        5
                                    ]
                                ]
                            }
                        ],
                        "false": [
                            {
                                "type": "hide",
                                "loc": [
                                    [
                                        2,
                                        5
                                    ]
                                ],
                                "time": 0
                            },
                            {
                                "type": "setValue",
                                "name": "flag:base8ShieldTop",
                                "value": "1"
                            },
                            {
                                "type": "closeDoor",
                                "id": "specialDoor",
                                "loc": [
                                    2,
                                    5
                                ]
                            },
                            {
                                "type": "show",
                                "loc": [
                                    [
                                        2,
                                        5
                                    ]
                                ],
                                "time": 0
                            }
                        ]
                    }
                ],
                "false": []
            },
            {
                "type": "if",
                "condition": "core.getBlockId(4,6)==null",
                "true": [
                    {
                        "type": "setValue",
                        "name": "flag:base8ShieldRight",
                        "value": "1"
                    },
                    {
                        "type": "closeDoor",
                        "id": "specialDoor",
                        "loc": [
                            4,
                            6
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "if",
                        "condition": "core.getBlockId(4,6)=='blueDoor'",
                        "true": [
                            {
                                "type": "setValue",
                                "name": "flag:base8ShieldRight",
                                "value": "2"
                            },
                            {
                                "type": "setBlock",
                                "number": "specialDoor",
                                "loc": [
                                    [
                                        4,
                                        6
                                    ]
                                ]
                            }
                        ],
                        "false": []
                    }
                ]
            },
            {
                "type": "if",
                "condition": "core.getBlockId(2,9)==null",
                "true": [
                    {
                        "type": "setValue",
                        "name": "flag:base8ShieldBottom",
                        "value": "1"
                    },
                    {
                        "type": "closeDoor",
                        "id": "specialDoor",
                        "loc": [
                            2,
                            9
                        ]
                    }
                ],
                "false": []
            },
            {
                "type": "show",
                "loc": [
                    [
                        3,
                        6
                    ],
                    [
                        1,
                        7
                    ],
                    [
                        3,
                        8
                    ]
                ],
                "time": 500
            }
        ]
    },
    "afterOpenDoor": {},
    "cannotMove": {},
    "width": 13,
    "height": 13,
    "autoEvent": {},
    "underGround": true,
    "bgmap": [

],
    "fgmap": [

]
}