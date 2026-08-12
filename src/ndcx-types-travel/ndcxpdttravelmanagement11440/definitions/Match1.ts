import { Application16 } from "./Application16";
import { MatchResult } from "./MatchResult";

/**
 * Match
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Match1 {
    /** Application */
    Application?: Application16;
    /** MatchResult */
    MatchResult?: MatchResult;
    /** WholePercentageSimpleType|xs:decimal|minInclusive,maxInclusive */
    Percentage?: string;
}
