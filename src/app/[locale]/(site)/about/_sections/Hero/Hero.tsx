import Prism from "prismjs";
import { assertDefined } from "@/lib/assert";
import styles from "./Hero.module.scss";
import { classNames } from "@/lib/classNames";
import { InteractiveText } from "./InteractiveText/InteractiveText";
import { Workspace } from "./Workspace/Workspace";

const SOURCE_CODE = [
    "const developer = {",
    "  name: 'NodalDOT',",
    "  status: 'Coding',",
    "  coffee: true",
    "};",
    "",
    "async function deploy() {",
    "  await developer.code();",
    "  console.log('Production ready!');",
    "}",
    "",
    "// Success!",
];

const FULL_SOURCE_CODE = SOURCE_CODE.join("\n");

const highlighted = Prism.highlight(
    FULL_SOURCE_CODE,
    assertDefined(Prism.languages["javascript"], "Prism javascript grammar is required"),
    "javascript"
);

export function Hero() {
    return (
        <section className={classNames(styles["about-hero"], "section")}>
            <Workspace source={FULL_SOURCE_CODE} highlighted={highlighted} />
            <InteractiveText />
        </section>
    );
}
