using System;
using System.Collections.Generic;
using System.Text.RegularExpressions;
using UnityEngine;

public class ExpressionParser : BaseClass
{
    private Dictionary<string, Func<object[], object>> FuncDic = new Dictionary<string, Func<object[], object>>();
    private Dictionary<string, Func<object[], object>> FuncSignDic = new Dictionary<string, Func<object[], object>>();
    private Dictionary<string, object> ValueDic = new Dictionary<string, object>();

    private List<string> Interrupt = new List<string>
    {
        "(",
        ",",
        "*",
        "/",
        "+",
        "-",
        "?",
        ">=",
        ">",
        "<=",
        "<",
        "==",
        "&&",
        "||",
        "!",
        "!="
    };

    /*裁切掉Math.部分的正则*/
    private string CutMathRegExp = @"Math\.";

    /**使用公式运行
    * 由于该套解释不支持"."运算，所有Math.使用时被去掉。
    * 如：Math.min(1,2)=>min(1,2),相同的结果：1。
    * @param expression 基础数据表达式.
    *
    * 例子：
    * var compiler:my9yu.MathParser=new my9yu.MathParser();
    * //表达式的参数:键值对
    * compiler.addParams({n1:100});
    * //基础数据表达式
    * compiler.runExpression("Math.ceil(n1/250)")
    */
    public object RunExpression(string expression)
    {
        if (expression != null)
        {
            MatchCollection mc = Regex.Matches(expression, CutMathRegExp);
            if (mc.Count > 0)
            {
                expression = expression.Replace(this.CutMathRegExp, "");
            }

            return this.Run(expression);
        }

        return false;
    }

    /// <summary>
    /// 运行脚本并得到运行结果
    /// </summary>
    /// <param Name="expression"></param>
    /// <param Name="isFast"></param>
    /// <returns></returns>
    public object Run(string expression, bool isFast = false)
    {
        //UnityEngine.Profiling.Profiler.BeginSample("[ExpressionParser " + expression + "]");
        if (string.IsNullOrEmpty(expression))
            return false;

        if (expression.IndexOf(" ") >= 0)
        {
            //去掉所有空格
            expression = expression.Replace(" ", "");
        }

        if (isFast)
        {
            object fastResult = RunFastExp(expression);
            if (fastResult == null || fastResult is GameObject || fastResult is Vector3)
            {
                //查找到显示对象，特殊处理
                return fastResult;
            }
            expression = fastResult.ToString();
        }

        int index = expression.IndexOf(")");

        while (index != -1)
        {
            int rightIndex = expression.IndexOf(")");
            int leftIndex = expression.Substring(0, rightIndex).LastIndexOf("(");
            int endLen = rightIndex - leftIndex - 1;

            string group = expression.Substring(leftIndex + 1, endLen);

            string newExpr = "";
            if (leftIndex != 0) newExpr += expression.Substring(0, leftIndex);

            object expVal = this.Validate(group);
            
            string fnName = this.GetLeftName(newExpr);
            if (fnName.Length > 0)
            {
                Func<object[], object> fn = null;
                this.FuncDic.TryGetValue(fnName, out fn);
                if (fn != null)
                {
                    string parStr = expVal.ToString();
                    if (parStr.IndexOf(",") > 0)
                    {
                        //有多个参数
                        string[] pars = parStr.Split(',');
                        expVal = fn(pars);
                    }
                    else
                    {
                        //只有一个参数
                        expVal = fn(new object[] { parStr });
                    }

                }
                else
                {
                    this.LogError("ExpressionParser, 表达式找不到对应的函数：" + fnName);
                    return null;
                    //fn = Math[fnName];
                    //expVal = fn.apply(null, pars);
                }

                if (expVal == null || expVal is GameObject || expVal is Vector3)
                {
                    //查找到显示对象，特殊处理
                    return expVal;
                }
                
                newExpr = newExpr.Substring(0, newExpr.Length - fnName.Length);
            }

            newExpr += expVal;
            if (rightIndex != expression.Length)
            {
                newExpr += expression.Substring(rightIndex + 1, expression.Length - (rightIndex + 1));
            }
            expression = newExpr;
            index = expression.IndexOf(")");
        }

        object result =  this.Validate(expression);
        //UnityEngine.Profiling.Profiler.EndSample();

        /*
        if (!string.IsNullOrEmpty(expression))
        {
            LogMgr.Instance.Log(string.Format("条件检测结果  expression:{0}    result:  {1}", expression, result));
        }
        */

        return result;
    }

    /// <summary>
    /// 执行快速表达式反射
    /// </summary>
    /// <param Name="expression"></param>
    private object RunFastExp(string expression)
    {
        Dictionary<string, Func<object[], object>>.Enumerator em = this.FuncSignDic.GetEnumerator();
        while (em.MoveNext())
        {
            if (expression.Contains(em.Current.Key))
            {
                object result = em.Current.Value(null);
                if (result == null || result is GameObject || result is Vector3)
                {
                    //查找到显示对象，特殊处理
                    return result;
                }

                int start = expression.IndexOf(em.Current.Key);
                int end = start + em.Current.Key.Length;

                string leftStr = expression.Substring(0, start);
                string rightStr = expression.Substring(end,  expression.Length - end);

                expression = leftStr + result + rightStr;
            }
        }
        em.Dispose();
        return expression;
    }

    /**
	* 批量的加变量，方便和原来的解析器接品一致。
	* @param param {变量名:变量值}
	*/
    public void AddParams(Dictionary<string, object> param)
    {
        foreach (KeyValuePair<string, object> pair in param)
        {
            this.ValueDic[pair.Key] = pair.Value;
        }
    }

    /**
	* 批量移变量
	* @param param
	*/
    public void RemoveParams(Dictionary<string, object> param)
    {
        foreach (KeyValuePair<string, object> pair in param)
        {
            if (this.ValueDic.ContainsKey(pair.Key))
            {
                this.ValueDic.Remove(pair.Key);
            }
        }
    }

    /**
     * 添加一个变量
     * @param variableName 变量名
     * @param value 变量值
     */
    public void AddVariable(string valueName, object value)
    {
        this.ValueDic[valueName] = value;
    }

    /**
    * 取变量值
    * @param variableName 变量名
    */
    public object GetVariable(string valueName)
    {
        if (this.ValueDic.ContainsKey(valueName))
        {
            return this.ValueDic[valueName];
        }

        return null;
    }

    /**
        * 删除指定变量
        * @param variableName 要删除的变量名
        * 
        */
    public void RemoveVariable(string valueName)
    {
        if (this.ValueDic.ContainsKey(valueName))
        {
            this.ValueDic.Remove(valueName);
        }
    }

    /**
    * 添加一个函数
    * @param functionName 函数名
    * @param fn 脚本运行到此函数时实际调用的处理函数。
    */
    public void AddFunction(string functionName, Func<object[], object> fn)
    {
        this.FuncDic[functionName] = fn;
        this.FuncSignDic[functionName + "()"] = fn;
    }

    /**
	* 删除指定函数
	* @param functionName 删除的函数对应的函数名
	*/
    public void RemoveFunction(string functionName)
    {
        if (this.FuncDic.ContainsKey(functionName))
        {
            this.FuncDic.Remove(functionName);
        }
    }


    private object Validate(string expression)
    {
        if (expression.IndexOf("\"") >= 0)
        {
            // 为了性能不用正则
            expression = expression.Replace("\"", "");
            expression = expression.Replace("\"", "");
            return expression;
        }
        if (expression.IndexOf("'") >= 0)
        {
            expression = expression.Replace("'", "");
            expression = expression.Replace("'", "");
            return expression;
        }
        if (expression.IndexOf(",") >= 0)
        {
            return expression;
        }

        int questionIndex = expression.IndexOf("?");
        if (questionIndex >= 0)
        {
            //三元运算
            string majorExp = expression.Substring(0, questionIndex);
            bool majorResult = (bool)this.Validate(majorExp);
            string minorExp = expression.Substring(questionIndex + 1, expression.Length - questionIndex - 1);
            string[] splitList = minorExp.Split(':');
            string group = majorResult ? splitList[0] : splitList[1];

            return this.Validate(group);
        }

        expression = this.Deal(expression, "!");


        while (true)
        {
            int selectIndex = 9999;
            string selectSign = null;

            for (int i = 0; i < this.Interrupt.Count; i++)
            {
                //优先处理最左侧的表达式
                string sign = this.Interrupt[i];
                int index = expression.IndexOf(sign);
                if (index >= 0)
                {
                    if (sign == "+" || sign == "-")
                    {
                        //处理加减时，如果表达式中有乘或除，则先不处理

                        if (expression.Contains("*"))
                            break;

                        if (expression.Contains("/"))
                            break;
                    }
                    else if (sign == "&&" || sign == "||")
                    {
                        //处理并或运算时，如果表达式中有其他逻辑运算符，则先不处理

                        if (expression.Contains(">"))
                            break;

                        if (expression.Contains(">="))
                            break;

                        if (expression.Contains("<"))
                            break;

                        if (expression.Contains("<="))
                            break;

                        if (expression.Contains("=="))
                            break;
                    }

                    if (index < selectIndex)
                    {
                        selectIndex = index;
                        selectSign = sign;
                    }
                }
            }
            if (selectSign == null)
            {
                break;
            }

            expression = this.Deal(expression, selectSign);
        }

        return this.GetValue(expression);
    }


    private string GetLeftName(string expr)
    {
        int len = expr.Length - 1;
        string fnName = "";
        for (int i = len; i >= 0; i--)
        {
            string s = expr.Substring(i, 1);
            if (s == "<" || s == ">" || s == "|" || s == "&" || s == "=")
            {
                if (this.Interrupt.IndexOf(expr.Substring(i - 1, 1) + s) != -1)
                {
                    s = expr.Substring(i - 1, 1) + s;
                    i = i - 1;
                }
            }
            if (this.Interrupt.IndexOf(s) != -1)
            {
                break;
            }

            fnName = s + fnName;
        }

        return fnName;
    }


    private string GetRightName(string expr)
    {
        int len = expr.Length;
        string fnName = "";
        for (int i = 0; i < len; i++)
        {
            string s = expr.Substring(i, 1);
            if (s == "<" || s == ">" || s == "|" || s == "&" || s == "=")
            {
                if (this.Interrupt.IndexOf(s + expr.Substring(i + 1, 1)) != -1)
                {
                    s += expr.Substring(i + 1, 1);
                    i = i + 1;
                }
            }
            if (this.Interrupt.IndexOf(s) != -1)
            {
                break;
            }

            fnName = fnName + s;
        }

        return fnName;
    }

    private object GetValue(string val)
    {
        if (val.ToLower() == "false")
            return false;

        if (val.ToLower() == "true")
            return true;

        if (this.ValueDic.ContainsKey(val))
        {
            return (this.ValueDic[val]);
        }
        else
        {
            if (Regex.IsMatch(val, @"[0-9]+[.]?$"))
            {
                //是数字
                return double.Parse(val);
            }

            return val;
        }
    }

    /// <summary>
    /// 处理表达式运算
    /// </summary>
    /// <param Name="expression"></param>
    /// <param Name="token"></param>
    /// <returns></returns>
    private string Deal(string expression, string token)
    {
        int tokenIndex = expression.IndexOf(token);
        if (tokenIndex == -1)
            return expression;

        if (token == "!")
        {
            int nonSignIndex = expression.IndexOf("!");
            string nextSign = expression.Substring(nonSignIndex + 1, 1);
            if (nextSign == "=")
            {
                token = "!=";
            }
        }
        string a = "";
        string b = "";
        string ls;
        string rs;
        object lv = null;
        object rv = null;
        object tv = null;


        if (token == "!")
        {
            int nonSignIndex = expression.IndexOf("!");
            while (nonSignIndex >= 0)
            {
                a = expression.Substring(0, nonSignIndex);
                int bSignStart = nonSignIndex + 1;
                b = expression.Substring(bSignStart, expression.Length - bSignStart);
                ls = this.GetLeftName(a);
                rs = this.GetRightName(b);
                //lv = this.GetValue(ls);
                rv = this.GetValue(rs);
                tv = !Convert.ToBoolean(rv);

                a = a.Substring(0, a.Length - ls.Length);
                b = b.Substring(rs.Length, b.Length - rs.Length);
                expression = a + tv + b;

                nonSignIndex = expression.IndexOf("!");
            }
        }
        else
        {
            int tokenSize = token.Length;
            a = expression.Substring(0, tokenIndex);
            b = expression.Substring(tokenIndex + tokenSize, expression.Length - tokenIndex - tokenSize);
            ls = this.GetLeftName(a);
            rs = this.GetRightName(b);
            lv = this.GetValue(ls);
            rv = this.GetValue(rs);
            switch (token)
            {
                case "+":
                    tv = double.Parse(lv.ToString()) + double.Parse(rv.ToString());
                    break;
                case "-":
                    tv = double.Parse(lv.ToString()) - double.Parse(rv.ToString());
                    break;
                case "*":
                    tv = double.Parse(lv.ToString()) * double.Parse(rv.ToString());
                    break;
                case "/":
                    tv = double.Parse(lv.ToString()) / double.Parse(rv.ToString());
                    break;
                case ">":
                    tv = double.Parse(lv.ToString()) > double.Parse(rv.ToString());
                    break;
                case ">=":
                    tv = double.Parse(lv.ToString()) >= double.Parse(rv.ToString());
                    break;
                case "<":
                    tv = double.Parse(lv.ToString()) < double.Parse(rv.ToString());
                    break;
                case "<=":
                    tv = double.Parse(lv.ToString()) <= double.Parse(rv.ToString());
                    break;
                case "==":
                    if (Regex.IsMatch(lv.ToString(), @"[0-9]+[.]?$") && Regex.IsMatch(rv.ToString(), @"[0-9]+[.]?$"))
                    {
                        //是数字
                        tv = double.Parse(lv.ToString()) == double.Parse(rv.ToString());
                    }
                    else
                    {
                        //布尔值
                        tv = Convert.ToBoolean(lv) == Convert.ToBoolean(rv);
                    }
                    break;
                case "&&":
                    tv = Convert.ToBoolean(lv) && Convert.ToBoolean(rv);
                    break;
                case "||":
                    tv = Convert.ToBoolean(lv) || Convert.ToBoolean(rv);
                    break;
                case "!=":
                    if (Regex.IsMatch(lv.ToString(), @"[0-9]+[.]?$") && Regex.IsMatch(rv.ToString(), @"[0-9]+[.]?$"))
                    {
                        //是数字
                        tv = double.Parse(lv.ToString()) != double.Parse(rv.ToString());
                    }
                    else
                    {
                        //布尔值
                        tv = Convert.ToBoolean(lv) != Convert.ToBoolean(rv);
                    }
                    break;

            }

            a = a.Substring(0, a.Length - ls.Length);
            b = b.Substring(rs.Length, b.Length - rs.Length);

            expression = a + tv + b;
        }

        return expression;
    }
}