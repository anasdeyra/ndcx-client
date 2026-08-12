import { EffectiveExpireDate } from "./EffectiveExpireDate";

/**
 * VoucherMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface VoucherMethod {
    /** ShortDescSimpleType|xs:string|maxLength */
    Number?: string;
    /** EffectiveExpireDate */
    EffectiveExpireDate?: EffectiveExpireDate;
    /** xs:decimal */
    RemainingValue?: number;
}
