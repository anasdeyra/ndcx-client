import { EffectiveExpireDate2 } from "./EffectiveExpireDate2";
import { Name2 } from "./Name2";

/** Voucher */
export interface Voucher2 {
    /** ShortDescSimpleType|xs:string|maxLength */
    Number?: string;
    /** EffectiveExpireDate */
    EffectiveExpireDate?: EffectiveExpireDate2;
    /** Name */
    Name?: Name2;
}
