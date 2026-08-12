import { Desc5 } from "./Desc5";
import { PtcOfferParameters1 } from "./PtcOfferParameters1";
import { TotalPrice4 } from "./TotalPrice4";
import { ALaCarteOfferItem1 } from "./ALaCarteOfferItem1";

/**
 * ALaCarteOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ALaCarteOffer1 {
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
    /** DateTimeType|xs:dateTime */
    OfferExpirationDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** ID_Type|xs:token */
    BaggageDisclosureRefID?: Array<string>;
    /** Desc[] */
    Desc?: Array<Desc5>;
    /** ID_Type|xs:token */
    DisclosureRefID?: string;
    /** ID_Type|xs:token */
    PenaltyRefID?: Array<string>;
    /** PTC_OfferParameters[] */
    PTC_OfferParameters?: Array<PtcOfferParameters1>;
    /** TotalPrice */
    TotalPrice?: TotalPrice4;
    /** ALaCarteOfferItem[] */
    ALaCarteOfferItem?: Array<ALaCarteOfferItem1>;
}
