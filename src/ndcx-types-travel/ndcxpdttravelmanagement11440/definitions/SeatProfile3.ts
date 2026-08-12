import { Desc6 } from "./Desc6";

/**
 * SeatProfile
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface SeatProfile3 {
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
    MarketingInformation?: Array<Desc6>;
}
