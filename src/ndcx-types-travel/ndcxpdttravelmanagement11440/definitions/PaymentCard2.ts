import { CardType } from "./CardType";
import { CardCode } from "./CardCode";
import { CardIssuerName1 } from "./CardIssuerName1";
import { CardHolderBillingAddress } from "./CardHolderBillingAddress";
import { Surcharge4 } from "./Surcharge4";
import { EffectiveExpireDate3 } from "./EffectiveExpireDate3";

/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PaymentCard2 {
    /** CardType */
    CardType?: CardType;
    /** CardCode */
    CardCode?: CardCode;
    /** PayCardNmbrSimpleType|xs:string|pattern */
    CardNumber?: string;
    /** xs:int */
    IssueNumber?: number;
    /** PayCardCVV_SimpleType|xs:string|pattern */
    SeriesCode?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    CardHolderName?: string;
    /** CardIssuerName */
    CardIssuerName?: CardIssuerName1;
    /** CardHolderBillingAddress */
    CardHolderBillingAddress?: CardHolderBillingAddress;
    /** MaskedCardNmbrSimpleType|xs:string|pattern */
    MaskedCardNumber?: string;
    /** xs:decimal */
    Amount?: number;
    /** Surcharge */
    Surcharge?: Surcharge4;
    /** EffectiveExpireDate */
    EffectiveExpireDate?: EffectiveExpireDate3;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    AddressValidation?: string;
    /** xs:string */
    TokenizedCardNumber?: string;
    /** IATA_CodeType|xs:string|pattern */
    ApprovalType?: string;
}
