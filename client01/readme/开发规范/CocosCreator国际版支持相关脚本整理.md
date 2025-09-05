# CocosCreator国际版支持相关脚本整理

## 文本抓取

> 1.抓取配置、预制、代码中所有的文本生成**翻译表-外包前.xlsx**
>
> 2.更新**翻译表-外包前.xlsx**，将代码中的文本中的模板字符串转换成${n}(n=1,2,3...)
>
> 3.对比**翻译表-外包前.xlsx**和**xx语言包.xlsx（繁体语言包.xlsx、英文语言包.xlsx...）**，检索出需要翻译的文，生成**翻译对比结果.xlsx**
>
> 4.重命名**翻译对比结果.xlsx**为**(年月日)翻译对比结果.xlsx**

```python
############ oversea_tools.py 主入口文件 ############

# 指令
# python oversea_tools.py diffExcel

# ！！！注意
# 使用前需要在 diffExcel() 方法里修改 translateFile指定对比的语言翻译表

def diffExcel():

    #生成文件
    outFile = os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', '翻译表-外包前.xlsx')
    # translateFile = os.path.join(RInfo.ART_EXPORT_PATH, '海外版UI', 'translate_file', '英语语言包.xlsx')
    translateFile = os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', '海外版', '语言包','繁体语言包.xlsx')
    #抓取
    os.system('python %s --mode grep' % os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', 'translate.py'))
    #转换
    os.system('python %s --translateFile %s' % (os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', 'upgrade_tmp_number.py'), outFile))
    #对比
    os.system('python %s --translateFile %s  --newFile %s' % (os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', 'diff_excel.py'), translateFile, outFile))
    #翻译对比表加上日期重命名
    newFile = os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', '海外版', '翻译结果对比', '%s翻译对比结果.xlsx' % time.strftime("%Y%m%d", time.localtime()))

    if os.path.exists(newFile):
        os.remove(newFile)
    os.rename(os.path.join(RInfo.PATH_CLIENT_TOOLS_ROOT, 'i18n', '海外版', '翻译结果对比', '翻译对比结果.xlsx'), newFile)
```

- **1.translate.py**

  python translate --mode grep/upgrade --dryRun

  **参数：**

  ​	--grep  重新抓取	

  ​	--upgrade  重新抓取并且使用 upgrade_tmp_number.py替换 ${}

  **生成内容：**

  ​	翻译表-外包前.xlsx

  ​	文本中包含的数字会被转换成 @n(n=1,2,3...)并且记录对应的值

  **注意：**

  ​	inputPaths 指定抓取的文件路径、文件后缀、对应表名

  ​	skipFiles 忽略文件

  ​	file2Catege 抓取的配置，用于指明文本内容对应的配置表

- **2.upgrade_tmp_number.py**

  python upgrade_tmp_number --translateFile 翻译表-外包前.xlsx

  **参数：**

  ​    --translateFile  **translate.py**脚本抓取后生成的文本内容表

  ​    --dryRun

  **生成内容：**

  ​    更新**翻译表-外包前.xlsx**，代码文本中的模板字符串会被转换成${n}(n=1,2,3...)

- **3.diff_excel.py**

  python diff_excel --newFile 翻译表-外包前.xlsx --translateFile 繁体语言包.xlsx

  **参数：**

  ​    --newFile **翻译表-外包前.xlsx**路径

  ​    --translateFile 语言包表路径（**繁体语言包.xlsx**、**英文语言包.xlsx**...）

  **生成内容：**
      生成**翻译对比结果.xlsx**，即检索出需要翻译的文本

- **4.重命名翻译对比结果表**

  以 **年月日**为前缀重命名**翻译对比结果.xlsx**