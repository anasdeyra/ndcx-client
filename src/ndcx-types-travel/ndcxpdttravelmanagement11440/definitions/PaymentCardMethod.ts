import { CardType } from "./CardType";
import { CardCode } from "./CardCode";
import { Contacts1 } from "./Contacts1";
import { CardIssuerName } from "./CardIssuerName";
import { CardholderAddress } from "./CardholderAddress";
import { EffectiveExpireDate1 } from "./EffectiveExpireDate1";

/**
 * PaymentCardMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PaymentCardMethod {
    /** CardType */
    CardType?: CardType;
    /** CardCode */
    CardCode?: CardCode;
    /** MaskedCardNmbrSimpleType|xs:string|pattern */
    MaskedCardNumber?: string;
    /** xs:string */
    TokenizedCardNumber?: string;
    /** Contacts */
    Contacts?: Contacts1;
    /** ProperNameSimpleType|xs:string|maxLength */
    CardHolderName?: string;
    /** CardIssuerName */
    CardIssuerName?: CardIssuerName;
    /** CardholderAddress */
    CardholderAddress?: CardholderAddress;
    /** EffectiveExpireDate */
    EffectiveExpireDate?: EffectiveExpireDate1;
    /** IATA_CodeType|xs:string|pattern */
    ApprovalType?: string;
}
