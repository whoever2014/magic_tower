main.floors.base_13=
{
    "floorId": "base_13",
    "title": "地下  13F",
    "name": "-13",
    "canFlyTo": true,
    "canUseQuickShop": true,
    "defaultGround": "ground",
    "images": [],
    "item_ratio": 4,
    "map": [
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1],
    [  1, 87,  0, 81,224,  0,  0, 81,  0,  0,  0, 88,  1],
    [  1,  0,  0,  1,  0, 31,  0,  1, 81,  1,  1,  1,  1],
    [  1, 82,  1,  1,121,  0, 21,  1,  0,  0,  0, 32,  1],
    [  1,  0, 28,  1,  1, 81,  1,  1,  1,  1,  0,  1,  1],
    [  1,370,  0,  1,  0,  0,224,  0,  1,227,  0,232,  1],
    [  1,  0,  0,  1,232,  1,  1, 81,  1,  0,  0,  0,  1],
    [  1,  0,389, 81,  0,  0,389,  0,  1,232,  0,227,  1],
    [  1, 81,  1,  1,  1,  1,  1,  1,  1,  1,  0,  1,  1],
    [  1,  0,  0,  0,  1,  0,227,  0,  1,390,  0,390,  1],
    [  1,224,  1,  0,  1, 31,  1,232,  0,  0, 39,  0,  1],
    [  1, 27,224,  0, 82,  0, 81,  0,  1,  0,390,  0,  1],
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1]
],
    "firstArrive": [],
    "events": {
        "10,5": [
            "\t[勇士,hero]糟糕，是陷阱！",
            {
                "type": "closeDoor",
                "id": "specialDoor",
                "loc": [
                    10,
                    4
                ]
            },
            {
                "type": "closeDoor",
                "id": "specialDoor",
                "loc": [
                    10,
                    8
                ]
            },
            "\t[勇士,hero]看来不解决掉这四个骑士是出不去了。",
            {
                "type": "hide",
                "time": 0
            }
        ],
        "8,10": [
            {
                "type": "setValue",
                "name": "flag:base13Secret",
                "value": "1"
            }
        ],
        "9,9": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "data": []
        },
        "11,9": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "data": []
        },
        "10,11": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "data": []
        },
        "4,3": [
            "\t[老人,man]东边那条走廊看着好走，其实是个陷阱。\n黄骑士和铁骑士分列两侧，一旦踏进去就会被关在里面。",
            "\t[老人,man]想出来，就得把黄、蓝两组骑士全部打倒，门才会重新打开。\n量力而行。",
            {
                "type": "hide",
                "time": 500
            }
        ]
    },
    "changeFloor": {
        "1,1": {
            "floorId": "base_12",
            "loc": [
                1,
                1
            ]
        },
        "11,1": {
            "floorId": "base_14",
            "loc": [
                11,
                1
            ]
        }
    },
    "afterBattle": {
        "9,5": [
            {
                "type": "addValue",
                "name": "flag:base13Knights",
                "value": "1"
            },
            {
                "type": "if",
                "condition": "flag:base13Knights==4",
                "true": [
                    "\t[勇士,hero]四个骑士都倒下了，门开了。",
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            4
                        ]
                    },
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            8
                        ]
                    }
                ]
            }
        ],
        "11,5": [
            {
                "type": "addValue",
                "name": "flag:base13Knights",
                "value": "1"
            },
            {
                "type": "if",
                "condition": "flag:base13Knights==4",
                "true": [
                    "\t[勇士,hero]四个骑士都倒下了，门开了。",
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            4
                        ]
                    },
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            8
                        ]
                    }
                ]
            }
        ],
        "9,7": [
            {
                "type": "addValue",
                "name": "flag:base13Knights",
                "value": "1"
            },
            {
                "type": "if",
                "condition": "flag:base13Knights==4",
                "true": [
                    "\t[勇士,hero]四个骑士都倒下了，门开了。",
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            4
                        ]
                    },
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            8
                        ]
                    }
                ]
            }
        ],
        "11,7": [
            {
                "type": "addValue",
                "name": "flag:base13Knights",
                "value": "1"
            },
            {
                "type": "if",
                "condition": "flag:base13Knights==4",
                "true": [
                    "\t[勇士,hero]四个骑士都倒下了，门开了。",
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            4
                        ]
                    },
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            8
                        ]
                    }
                ]
            }
        ],
        "9,9": [
            {
                "type": "if",
                "condition": "!core.enemyExists(9,9)&&!core.enemyExists(11,9)&&!core.enemyExists(10,11)",
                "true": [
                    {
                        "type": "if",
                        "condition": "flag:base13SwordTop==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    10,
                                    8
                                ]
                            }
                        ],
                        "false": []
                    },
                    {
                        "type": "if",
                        "condition": "flag:base13SwordLeft==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    8,
                                    10
                                ]
                            }
                        ],
                        "false": []
                    }
                ],
                "false": []
            }
        ],
        "11,9": [
            {
                "type": "if",
                "condition": "!core.enemyExists(9,9)&&!core.enemyExists(11,9)&&!core.enemyExists(10,11)",
                "true": [
                    {
                        "type": "if",
                        "condition": "flag:base13SwordTop==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    10,
                                    8
                                ]
                            }
                        ],
                        "false": []
                    },
                    {
                        "type": "if",
                        "condition": "flag:base13SwordLeft==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    8,
                                    10
                                ]
                            }
                        ],
                        "false": []
                    }
                ],
                "false": []
            }
        ],
        "10,11": [
            {
                "type": "if",
                "condition": "!core.enemyExists(9,9)&&!core.enemyExists(11,9)&&!core.enemyExists(10,11)",
                "true": [
                    {
                        "type": "if",
                        "condition": "flag:base13SwordTop==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    10,
                                    8
                                ]
                            }
                        ],
                        "false": []
                    },
                    {
                        "type": "if",
                        "condition": "flag:base13SwordLeft==1",
                        "true": [
                            {
                                "type": "openDoor",
                                "loc": [
                                    8,
                                    10
                                ]
                            }
                        ],
                        "false": []
                    }
                ],
                "false": []
            }
        ]
    },
    "afterGetItem": {
        "10,10": [
            {
                "type": "if",
                "condition": "core.getBlockId(10,8)==null",
                "true": [
                    {
                        "type": "setValue",
                        "name": "flag:base13SwordTop",
                        "value": "1"
                    },
                    {
                        "type": "closeDoor",
                        "id": "specialDoor",
                        "loc": [
                            10,
                            8
                        ]
                    }
                ],
                "false": []
            },
            {
                "type": "if",
                "condition": "core.getBlockId(8,10)==null || core.getBlockId(8,10)=='none'",
                "true": [
                    {
                        "type": "if",
                        "condition": "flag:base13Secret==1",
                        "true": [
                            {
                                "type": "setBlock",
                                "number": "yellowWall",
                                "loc": [
                                    [
                                        8,
                                        10
                                    ]
                                ]
                            }
                        ],
                        "false": [
                            {
                                "type": "hide",
                                "loc": [
                                    [
                                        8,
                                        10
                                    ]
                                ],
                                "time": 0
                            },
                            {
                                "type": "setValue",
                                "name": "flag:base13SwordLeft",
                                "value": "1"
                            },
                            {
                                "type": "closeDoor",
                                "id": "specialDoor",
                                "loc": [
                                    8,
                                    10
                                ]
                            },
                            {
                                "type": "show",
                                "loc": [
                                    [
                                        8,
                                        10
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
                "type": "show",
                "loc": [
                    [
                        9,
                        9
                    ],
                    [
                        11,
                        9
                    ],
                    [
                        10,
                        11
                    ]
                ],
                "time": 500
            }
        ]
    },
    "afterOpenDoor": {},
    "cannotMove": {},
    "upFloor": null,
    "width": 13,
    "height": 13,
    "autoEvent": {},
    "underGround": true,
    "bgmap": [

],
    "fgmap": [

]
}