export default  {
  default: _ => '校验失败',
  required: _ => '该项为必填项',
  enum: '%s必须为%s中的一项',
  whitespace: _ => '不可为空',
  date: {
    format: ' %s日期%s不是合法的日期格式%s',
    parse: '%s不能被转换为不合法的日期%s',
    invalid: '%s日期%s不合法',
  },
  types: {
    string: '%s不是%s类型',
    method: '%s is not a %s (function)',
    array: '%s不是%s类型',
    object: '%s不是%s类型',
    number: '%s不是%s类型',
    date: '%s不是%s类型',
    boolean: '%s不是%s类型',
    integer: '%s不是%s类型',
    float: '%s不是%s类型',
    regexp: '%s不是一个合法的%s',
    email: '%s不是一个合法的%s',
    url: '%s不是一个合法的%s',
    hex: '%s不是一个合法的%s',
  },
  string: {
    len: '%s必须为%s个字符',
    min: '%s不能少于%s个字符',
    max: '%s不能多于%s个字符',
    range: '%s字符个数必须在%s和%s之间',
  },
  number: {
    len: '%s必须等于%s',
    min: '%s不能小于%s',
    max: '%s不能大于%s',
    range: '%s必须在%s和%s之间',
  },
  array: {
    len: '%s长度必须为%s',
    min: '%s长度不能小于%s',
    max: '%s长度不能大于%s',
    range: '%s长度必须在%s和%s之间',
  },
  pattern: {
    mismatch: '%s的值%s与约定的格式%s不符',
  }
}