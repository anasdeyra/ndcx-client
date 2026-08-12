import { Application2 } from "./Application2";
import { EffectivePeriod } from "./EffectivePeriod";

/** Certificate */
export interface Certificate {
    /** ProperNameSimpleType|xsd:string|maxLength */
    Number?: string;
    /** Application */
    Application?: Application2;
    /** EffectivePeriod */
    EffectivePeriod?: EffectivePeriod;
}
