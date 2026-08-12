import { Desc7 } from "./Desc7";
import { DiscountContext4 } from "./DiscountContext4";

/**
 * SeatProfile
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface SeatProfile4 {
    /** ID_Type|xs:token */
    SeatProfileID?: string;
    /** CodeType|xs:token */
    CharacteristicCode?: Array<string>;
    /** xs:decimal */
    SeatWidthMeasure?: number;
    /** xs:decimal */
    SeatPitchMeasure?: number;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** MarketingInformation[] */
    MarketingInformation?: Array<Desc7>;
    /** SeatKeywords[] */
    SeatKeywords?: Array<DiscountContext4>;
}
