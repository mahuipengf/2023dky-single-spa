import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import queryString from 'query-string';
import { auth } from '../Auth';
import request from '../request';
import api from '../api';

interface Props {
  nid: number;
  op: string; // 需要查询的权限点，只支持查询一个权限点！！！
  children?: any;
  canDoNodeOpsCBK: (canDoNodeOps: boolean) => void;
}

export default function index(props: Props) {
  const [canDoNodeOps, setCanDoNodeOps] = useState(false);

  useEffect(() => {
    if (props.nid && props.op) {
      const query = {
        username: _.get(auth.getSelftProfile(), 'username'),
        nid: props.nid,
        ops: props.op,
      };
      request(`${api.canDoNodeOps}?${queryString.stringify(query)}`).then((res) => {
        const newCanDoNodeOps = _.get(res, props.op, false);
        setCanDoNodeOps(newCanDoNodeOps);
        if (props.canDoNodeOpsCBK) {
          props.canDoNodeOpsCBK(newCanDoNodeOps);
        }
      });
    }
  }, [props.nid, props.op]);

  if (canDoNodeOps) {
    return <div style={{ display: 'inline-block' }}>{props.children}</div>;
  }

  return null;
}
