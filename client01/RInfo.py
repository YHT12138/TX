#!/usr/bin/env python
# -*- coding: utf-8 -*- 
#Author: sanhua.zhang
#Email: sanhua.zh@foxmail.com

#fixed coding
import sys
import os 

PROJ_NAME = "X6"

PATH_BASE = os.path.abspath(os.path.dirname(__file__))

PATH_PUBLIC = os.path.join(PATH_BASE, "..", "public")
PATH_EGRET_PROJ_ROOT = PATH_BASE
PATH_CLIENT_TOOLS_ROOT = os.path.join(PATH_BASE, "tools")
PATH_PROJ_RES_ROOT = os.path.join(PATH_EGRET_PROJ_ROOT, "assets", "resources")
PATH_PROJ_RES_IGNORE_ROOT = os.path.join(PATH_EGRET_PROJ_ROOT, "assets", "resources_ignore")
# PATH_CLIENT_MIC_ANDROID_PROJ_ROOT = os.path.join(PATH_BASE, "app", "mic", "h5andr_bhsg")
# PATH_CLIENT_MIC_IOS_PROJ_ROOT = os.path.join(PATH_BASE, "app", "mic", "h5ios_hybrid")
# PATH_DESIGN_ROOT = os.path.join(PATH_BASE, "../../../../design")

RUN_LOG_WEBHOOK_PY = 'python %s --content ' % os.path.join(PATH_CLIENT_TOOLS_ROOT, 'release', 'goDTalkWebHook.py')

# RELESE_PATH_ROOT = os.path.join(PATH_EGRET_PROJ_ROOT, 'bin-release', 'web')

# 给本机设置美术导出文件夹路径，不要提交
ART_EXPORT_PATH = '/Users/chl/Documents/flamingo/X6/art/导出'
# TEXTUREMERGER_CMD = '/Applications/TextureMerger.app/Contents/MacOS/TextureMerger'


# 在自动化的机器上手动设置true，部分脚本里面判断这个值可以在执行前svn update，然后执行结束发钉钉消息
AM_I_ROBOT = False

