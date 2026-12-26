import { TagStyle } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

export const codeBlockTags: TagStyle[] = [
  {
    tag: t.function(t.variableName),
    color: 'var(--code-block-function, #F39C12)',
  },
  {
    tag: [t.variableName, t.paren, t.bracket, t.separator, t.operator],
    color: 'var(--code-block-neutral, #dae3e3)',
  },
  {
    tag: t.constant(t.name),
    color: 'var(--code-block-constant, #5beff4)',
  },
  {
    tag: [t.labelName, t.literal],
    color: 'var(--code-block-comment, #7f8c8d)',
  },
  {
    tag: t.typeName,
    color: 'var(--code-block-type, #0CA1A6)',
  },
  {
    tag: t.processingInstruction,
    color: 'var(--code-block-directive, #afda00)',
  },
  {
    tag: t.propertyName,
    color: 'var(--code-block-property, #ff7519)',
  },
  {
    tag: t.keyword,
    color: 'var(--code-block-keyword, #C586C0)',
  },
  {
    tag: t.comment,
    color: `var(--code-block-comment, #7f8c8d) !important`,
  },
  {
    tag: t.number,
    color: 'var(--code-block-number, #7fcbcd)',
  },
  {
    tag: t.string,
    color: 'var(--code-block-string, #00ab75)',
  },
];
