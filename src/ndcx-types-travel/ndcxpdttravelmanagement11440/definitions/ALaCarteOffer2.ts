import { Desc7 } from "./Desc7";
import { PtcOfferParameters2 } from "./PtcOfferParameters2";
import { TotalPrice5 } from "./TotalPrice5";
import { ALaCarteOfferItem2 } from "./ALaCarteOfferItem2";

/**
 * ALaCarteOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ALaCarteOffer2 {
    /** ID_Type|xs:token */
    OfferID?: string;
    /** AirlineDesigCodeType|xs:string */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** AirlineDesigCodeType|xs:string */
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
    BaggageAllowanceRefID?: Array<string>;
    /** ID_Type|xs:token */
    BaggageDisclosureRefID?: Array<string>;
    /** Desc[] */
    Desc?: Array<Desc7>;
    /** ID_Type|xs:token */
    DisclosureRefID?: string;
    /** ID_Type|xs:token */
    PenaltyRefID?: Array<string>;
    /** PTC_OfferParameters[] */
    PTC_OfferParameters?: Array<PtcOfferParameters2>;
    /** TotalPrice */
    TotalPrice?: TotalPrice5;
    /** ALaCarteOfferItem[] */
    ALaCarteOfferItem?: Array<ALaCarteOfferItem2>;
}
