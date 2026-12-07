/*******************************************
 * ██╗  ██╗ ██╗   ██╗      ██╗  ██████╗
 * ██║  ██║ ██║   ██║      ██║ ██╔═══██╗
 * ███████║ ██║   ██║      ██║ ██║   ██║
 * ██╔══██║ ██║   ██║ ██   ██║ ██║   ██║
 * ██║  ██║ ╚██████╔╝ ╚█████╔╝ ╚██████╔╝
 * ╚═╝  ╚═╝  ╚═════╝   ╚════╝   ╚═════╝
 * Copyright (c) 2026 archer0423
 *******************************************/

import { journal } from '../core/journal';

/**
 * 快捷调用
 * @param task 任务
 * @param thisPtr this 指向
 * @param args 入参
 */
export function QuickInvoke<F extends (...args: any[]) => void>(
  task: F | undefined,
  thisPtr: unknown,
  ...args: Parameters<F>
) {
  if (typeof task === 'function') {
    try {
      if (typeof thisPtr === 'object') {
        if (args.length > 0) {
          task.apply(thisPtr, args);
        } else {
          task.apply(thisPtr);
        }
      } else {
        if (args.length > 0) {
          task(...args);
        } else {
          task();
        }
      }
    } catch (e) {
      journal.system.error('QuickInvoke 任务运行时错误', e);
    }
  }
}
