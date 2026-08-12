
/** BookingInstructions */
export interface BookingInstructions {
    /** CodeType|xs:token */
    SSRCode?: Array<string>;
    /** TextType|xs:string */
    OSIText?: Array<string>;
    /** xs:string */
    Method?: string;
    /** xs:string */
    UpgradeMethod?: string;
    /** TextType|xs:string */
    Text?: Array<string>;
    /** xs:string */
    Equipment?: string;
}
