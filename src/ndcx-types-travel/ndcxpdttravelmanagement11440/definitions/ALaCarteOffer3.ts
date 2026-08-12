import { Desc9 } from "./Desc9";
import { PtcOfferParameters3 } from "./PtcOfferParameters3";
import { TotalPrice6 } from "./TotalPrice6";
import { ALaCarteOfferItem3 } from "./ALaCarteOfferItem3";

/**
 * ALaCarteOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ALaCarteOffer3 {
    /** ID_Type|xs:token */
    OfferID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    ValidatingCarrierCode?: string;
    /** IndType|xs:boolean */
    RequestedDateInd?: boolean;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURL?: string;
    /** IndType|xs:boolean */
    RedemptionInd?: boolean;
    /** TextType|xs:string */
    MatchAppText?: string;
    /** CodeType|xs:token */
    MatchType?: string;
    /** PercentType|xs:decimal */
    MatchPercent?: number;
    /** xs:dateTime */
    OfferExpirationDateTime?: Date;
    /** xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** ID_Type|xs:token */
    BaggageDisclosureRefID?: Array<string>;
    /** Desc[] */
    Desc?: Array<Desc9>;
    /** ID_Type|xs:token */
    DisclosureRefID?: string;
    /** ID_Type|xs:token */
    PenaltyRefID?: Array<string>;
    /** PTC_OfferParameters[] */
    PTC_OfferParameters?: Array<PtcOfferParameters3>;
    /** TotalPrice */
    TotalPrice?: TotalPrice6;
    /** ALaCarteOfferItem[] */
    ALaCarteOfferItem?: Array<ALaCarteOfferItem3>;
}
