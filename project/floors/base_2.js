main.floors.base_2=
{
    "floorId": "base_2",
    "title": "地下  2F",
    "name": "-2",
    "canFlyTo": true,
    "canUseQuickShop": true,
    "defaultGround": "ground",
    "images": [],
    "item_ratio": 3,
    "map": [
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1],
    [  1,  0, 32,  0,  1,  0,373,  0,  1,  0,  0, 23,  1],
    [  1, 27,  0, 28,  1,393,  1,372,  1,  0,  0,  0,  1],
    [  1,  1, 85,  1,  1,  0,  1,  0,  1,  1, 85,  1,  1],
    [  1,374,  0,374,  1,  0, 82,  0,  1,373,  0,373,  1],
    [  1,  0,  0,  0,  0,  0,  1,  0,  0,  0,  0,  0,  1],
    [  1, 81,  1, 81,  1,  1,  1,  1,  1,  1,  1, 81,  1],
    [  1,393,  1,373,  0,  0, 81,372,  0,  0,  1,393,  1],
    [  1, 28,  1,  0, 31, 31,  1, 21, 21,372,  1, 27,  1],
    [  1,  1,  1,  1,  1,  1,  1,  1,  1, 81,  1,  1,  1],
    [  1,  0,  0,  0,  1,  0, 32,  0,  1,  0,  0,  0,  1],
    [  1, 88,  0,  0, 81,393,  0,393, 81,  0,  0, 87,  1],
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1]
],
    "firstArrive": [
        {
            "type": "hide",
            "loc": [
                [
                    1,
                    1
                ]
            ]
        }
    ],
    "events": {},
    "changeFloor": {
        "11,11": {
            "floorId": "base_1",
            "stair": "downFloor"
        },
        "1,11": {
            "floorId": "base_3",
            "stair": "upFloor"
        }
    },
    "afterBattle": {
        "9,4": [
            {
                "type": "if",
                "condition": "flag:doorB2_1==1",
                "true": [
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            3
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "addValue",
                        "name": "flag:doorB2_1",
                        "value": "1"
                    }
                ]
            }
        ],
        "11,4": [
            {
                "type": "if",
                "condition": "flag:doorB2_1==1",
                "true": [
                    {
                        "type": "openDoor",
                        "loc": [
                            10,
                            3
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "addValue",
                        "name": "flag:doorB2_1",
                        "value": "1"
                    }
                ]
            }
        ],
        "3,4": [
            {
                "type": "if",
                "condition": "flag:doorB2_2==1",
                "true": [
                    {
                        "type": "openDoor",
                        "loc": [
                            2,
                            3
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "addValue",
                        "name": "flag:doorB2_2",
                        "value": "1"
                    }
                ]
            }
        ],
        "1,4": [
            {
                "type": "if",
                "condition": "flag:doorB2_2==1",
                "true": [
                    {
                        "type": "openDoor",
                        "loc": [
                            2,
                            3
                        ]
                    }
                ],
                "false": [
                    {
                        "type": "addValue",
                        "name": "flag:doorB2_2",
                        "value": "1"
                    }
                ]
            }
        ]
    },
    "afterGetItem": {},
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