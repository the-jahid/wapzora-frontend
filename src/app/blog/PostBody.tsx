import { labelsFor, smart, type Block, type Lang } from "@/content/blog";
import { CopyButton } from "./CopyButton";
import { Inline } from "./Inline";
import styles from "./blog.module.css";

export function PostBody({ blocks, lang = "en" }: { blocks: Block[]; lang?: Lang }) {
  return blocks.map((block, index) => <BlockView key={index} block={block} lang={lang} />);
}

function BlockView({ block, lang }: { block: Block; lang: Lang }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id}>
          <Inline text={block.text} />
        </h2>
      );
    case "h3":
      return (
        <h3>
          <Inline text={block.text} />
        </h3>
      );
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, index) => (
            <li key={index}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        // Scrolls sideways on phones; focusable so keyboard users can scroll it too.
        <div className={styles.tableWrap} role="region" aria-label={smart(block.caption)} tabIndex={0}>
          <table>
            <caption>{smart(block.caption)}</caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {smart(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "templates": {
      const { copy, copied } = labelsFor(lang);
      return (
        <div className={styles.templates}>
          {block.items.map((item) => (
            <figure key={item.label} className={styles.template}>
              <figcaption className={styles.templateHead}>
                <span>{smart(item.label)}</span>
                <CopyButton text={smart(item.text)} label={smart(item.label)} copyText={copy} copiedText={copied} />
              </figcaption>
              <p>{smart(item.text)}</p>
            </figure>
          ))}
        </div>
      );
    }
    case "note":
      return (
        <aside className={styles.note}>
          <strong>{smart(block.title)}</strong>
          <p>
            <Inline text={block.text} />
          </p>
        </aside>
      );
  }
}
