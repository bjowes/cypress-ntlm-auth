import assert from "assert";

import { CreateScopedContainer, DiTypes } from '../../../src/startup/dependency.injection.ts'

import type { INtlm } from "../../../src/ntlm/interfaces/i.ntlm.ts";

describe("NTLM hashes", function () {
  const container = CreateScopedContainer();

  let ntlm: INtlm;

  const hostName = "LightCity";
  const domainName = "Ursa-Minor";
  const user = "Zaphod";
  const password = "Beeblebrox";
  const nonce = "SrvNonce";

  const NTLMv1asciiType1 = "NTLM TlRMTVNTUAABAAAAgoIAAgAAAAAoAAAAAAAAACgAAAAKALpHAAAADw==";
  const NTLMv1asciiType1withDomainAndWS =
    "NTLM TlRMTVNTUAABAAAAgrIAAgoACgAoAAAACQAJADIAAAAKALpHAAAAD1VSU0EtTUlOT1JMSUdIVENJVFk=";

  const NTLMv2asciiType1 = "NTLM TlRMTVNTUAABAAAAAoAIAgAAAAAoAAAAAAAAACgAAAAKALpHAAAADw==";
  const NTLMv2asciiType1withDomainAndWS =
    "NTLM TlRMTVNTUAABAAAAArAIAgoACgAoAAAACQAJADIAAAAKALpHAAAAD1VSU0EtTUlOT1JMSUdIVENJVFk=";

  const NTLMv1asciiType2 =
    "NTLM TlRMTVNTUAACAAAACgAKADgAAAAGAoECU3J2Tm9uY2UAAAAAAAAAABwAHABCAAAACgC6RwAAAA9VUlNBLU1JTk9SAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAAAAAA==";
  const NTLMv1ucsType2 =
    "NTLM TlRMTVNTUAACAAAAFAAUADgAAAAFAoECU3J2Tm9uY2UAAAAAAAAAABwAHABMAAAACgC6RwAAAA9VAFIAUwBBAC0ATQBJAE4ATwBSAAIAFABVAFIAUwBBAC0ATQBJAE4ATwBSAAAAAAA=";

  const NTLMv2asciiType2 =
    "NTLM TlRMTVNTUAACAAAACgAKADgAAAAGAIkCU3J2Tm9uY2UAAAAAAAAAABwAHABCAAAACgC6RwAAAA9VUlNBLU1JTk9SAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAAAAAA==";
  const NTLMv2ucsType2 =
    "NTLM TlRMTVNTUAACAAAAFAAUADgAAAAFAIkCU3J2Tm9uY2UAAAAAAAAAABwAHABMAAAACgC6RwAAAA9VAFIAUwBBAC0ATQBJAE4ATwBSAAIAFABVAFIAUwBBAC0ATQBJAE4ATwBSAAAAAAA=";

  const NTLMv2asciiType2withFullTargetInfo =
    "NTLM TlRMTVNTUAACAAAACgAKADgAAAAGAIkCU3J2Tm9uY2UAAAAAAAAAAJYAlgBCAAAACgC6RwAAAA9VUlNBLU1JTk9SAQAQAE0ATwBTAEkAUwBMAEUAWQACABQAVQBSAFMAQQAtAE0ASQBOAE8AUgADACYATQBvAHMASQBzAGwAZQB5AC4AdQByAHMAYQAuAG0AaQBuAG8AcgAEABQAdQByAHMAYQAuAG0AaQBuAG8AcgAFABQAdQByAHMAYQAuAG0AaQBuAG8AcgAHAAgApS8jGTAw1QEAAAAA";
  const NTLMv2ucsType2withFullTargetInfo =
    "NTLM TlRMTVNTUAACAAAAFAAUADgAAAAFAIkCU3J2Tm9uY2UAAAAAAAAAAJYAlgBMAAAACgC6RwAAAA9VAFIAUwBBAC0ATQBJAE4ATwBSAAEAEABNAE8AUwBJAFMATABFAFkAAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAwAmAE0AbwBzAEkAcwBsAGUAeQAuAHUAcgBzAGEALgBtAGkAbgBvAHIABAAUAHUAcgBzAGEALgBtAGkAbgBvAHIABQAUAHUAcgBzAGEALgBtAGkAbgBvAHIABwAIAKUvIxkwMNUBAAAAAA==";

  const NTLMv2asciiType2WithKeyExchange = 
    "NTLM TlRMTVNTUAACAAAACgAKADgAAAAGAIniU3J2Tm9uY2UAAAAAAAAAABwAHABCAAAACgC6RwAAAA9VUlNBLU1JTk9SAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAAAAAA==";
  

  const NTLMv1asciiType3 =
    "NTLM TlRMTVNTUAADAAAAGAAYAGEAAAAYABgAeQAAAAoACgBIAAAABgAGAFIAAAAJAAkAWAAAAAAAAACRAAAABgKBAgoAukcAAAAPVVJTQS1NSU5PUlphcGhvZExJR0hUQ0lUWa2Hym3v40aFucQ8R3qMQtYAZn1okufol+DgDeMQShvyBT8Hx92oLTxImumJ4bAA0w==";
  const NTLMv1ucsType3 =
    "NTLM TlRMTVNTUAADAAAAGAAYAHoAAAAYABgAkgAAABQAFABIAAAADAAMAFwAAAASABIAaAAAAAAAAACqAAAABQKBAgoAukcAAAAPVQBSAFMAQQAtAE0ASQBOAE8AUgBaAGEAcABoAG8AZABMAEkARwBIAFQAQwBJAFQAWQCth8pt7+NGhbnEPEd6jELWAGZ9aJLn6Jfg4A3jEEob8gU/B8fdqC08SJrpieGwANM=";

  const NTLMv2asciiType3 =
    "NTLM TlRMTVNTUAADAAAAGAAYAGEAAABMAEwAeQAAAAoACgBIAAAABgAGAFIAAAAJAAkAWAAAAAAAAADFAAAABgCJAgoAukcAAAAPVVJTQS1NSU5PUlphcGhvZExJR0hUQ0lUWUGK1NLCBoOaRFumGONF595DbGlOb25jZQYFglpeybeFqvRixghlZ4UBAQAAAAAAAIBkkc+qdmAQQ2xpTm9uY2UAAAAAAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAAAAAAAAAAA=";
  const NTLMv2ucsType3 =
    "NTLM TlRMTVNTUAADAAAAGAAYAHoAAABMAEwAkgAAABQAFABIAAAADAAMAFwAAAASABIAaAAAAAAAAADeAAAABQCJAgoAukcAAAAPVQBSAFMAQQAtAE0ASQBOAE8AUgBaAGEAcABoAG8AZABMAEkARwBIAFQAQwBJAFQAWQBBitTSwgaDmkRbphjjRefeQ2xpTm9uY2UGBYJaXsm3har0YsYIZWeFAQEAAAAAAACAZJHPqnZgEENsaU5vbmNlAAAAAAIAFABVAFIAUwBBAC0ATQBJAE4ATwBSAAAAAAAAAAAA";

  const NTLMv2asciiType3withFullTargetInfo =
    "NTLM TlRMTVNTUAADAAAAGAAYAHEAAADOAM4AiQAAAAoACgBYAAAABgAGAGIAAAAJAAkAaAAAAAAAAABXAQAABgCJAgoAukcAAAAP2fjzqJY/7wxEYeR28AGdg1VSU0EtTUlOT1JaYXBob2RMSUdIVENJVFkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADXhZHgC0fgPJIzov16QnSMAQEAAAAAAAClLyMZMDDVAUNsaU5vbmNlAAAAAAEAEABNAE8AUwBJAFMATABFAFkAAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAwAmAE0AbwBzAEkAcwBsAGUAeQAuAHUAcgBzAGEALgBtAGkAbgBvAHIABAAUAHUAcgBzAGEALgBtAGkAbgBvAHIABQAUAHUAcgBzAGEALgBtAGkAbgBvAHIABwAIAKUvIxkwMNUBBgAEAAIAAAAAAAAAAAAAAA==";
  const NTLMv2ucsType3withFullTargetInfo =
    "NTLM TlRMTVNTUAADAAAAGAAYAIoAAADOAM4AogAAABQAFABYAAAADAAMAGwAAAASABIAeAAAAAAAAABwAQAABQCJAgoAukcAAAAPZMtzZqis7BLo0lsLULi+9FUAUgBTAEEALQBNAEkATgBPAFIAWgBhAHAAaABvAGQATABJAEcASABUAEMASQBUAFkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA14WR4AtH4DySM6L9ekJ0jAEBAAAAAAAApS8jGTAw1QFDbGlOb25jZQAAAAABABAATQBPAFMASQBTAEwARQBZAAIAFABVAFIAUwBBAC0ATQBJAE4ATwBSAAMAJgBNAG8AcwBJAHMAbABlAHkALgB1AHIAcwBhAC4AbQBpAG4AbwByAAQAFAB1AHIAcwBhAC4AbQBpAG4AbwByAAUAFAB1AHIAcwBhAC4AbQBpAG4AbwByAAcACAClLyMZMDDVAQYABAACAAAAAAAAAAAAAAA=";

  beforeEach(function () {
    ntlm = container.resolve<INtlm>(DiTypes.ntlm);
  });

  it("should create expected Type 1 message. NTLMv1 ASCII", function () {
    const type1 = ntlm.createType1Message(1, "", "");
    assert.equal(type1.header(), NTLMv1asciiType1);
  });

  it("should create expected Type 1 message. NTLMv1 ASCII with domain and workstation", function () {
    const type1 = ntlm.createType1Message(1, hostName.toUpperCase(), domainName.toUpperCase());
    assert.equal(type1.header(), NTLMv1asciiType1withDomainAndWS);
  });

  /* TODO bjowes
  it("should create expected Type 1 message. NTLMv2 ASCII", function () {
    const type1 = ntlm.createType1Message(2, "", "");
    assert.equal(type1.header(), NTLMv2asciiType1);
  });
  

  it("should create expected Type 1 message. NTLMv2 ASCII with domain and workstation", function () {
    const type1 = ntlm.createType1Message(2, hostName.toUpperCase(), domainName.toUpperCase());
    assert.equal(type1.header(), NTLMv2asciiType1withDomainAndWS);
  });
*/

  it("should decode Type 2 message. NTLMv1 ASCII", function () {
    const type2 = ntlm.decodeType2Message(NTLMv1asciiType2);
    // ["Negotiate OEM", "Request Target", "Negotiate NTLM", "Target Type Domain", "Negotiate Target Info", "Negotiate Version"]
    assert.equal(type2.flags, 0x02810206);
    assert.equal(type2.version, 1);
    assert.equal(type2.encoding, "ascii");
    assert.equal(type2.targetInfo.parsed["DOMAIN"], domainName.toUpperCase());
    assert.equal(type2.targetInfo.parsed["SERVER_TIMESTAMP"], undefined);
    assert.equal(type2.challenge.toString("ascii"), nonce);
  });

  it("should decode Type 2 message. NTLMv1 UCS2", function () {
    const type2 = ntlm.decodeType2Message(NTLMv1ucsType2);
    // ["Negotiate Unicode", "Request Target", "Negotiate NTLM", "Target Type Domain", "Negotiate Target Info", "Negotiate Version"]
    assert.equal(type2.flags, 0x02810205);
    assert.equal(type2.version, 1);
    assert.equal(type2.encoding, "ucs2");
    assert.equal(type2.targetInfo.parsed["DOMAIN"], domainName.toUpperCase());
    assert.equal(type2.targetInfo.parsed["SERVER_TIMESTAMP"], undefined);
    assert.equal(type2.challenge.toString("ascii"), nonce);
  });

  it("should decode Type 2 message. NTLMv2 ASCII", function () {
    const type2 = ntlm.decodeType2Message(NTLMv2asciiType2);
    // ["Negotiate OEM", "Request Target", "Target Type Domain", "Negotiate NTLM2 Key", "Negotiate Target Info", "Negotiate Version"]
    assert.equal(type2.flags, 0x02890006);
    assert.equal(type2.version, 2);
    assert.equal(type2.encoding, "ascii");
    assert.equal(type2.targetInfo.parsed["DOMAIN"], domainName.toUpperCase());
    assert.equal(type2.targetInfo.parsed["SERVER_TIMESTAMP"], undefined);
    assert.equal(type2.challenge.toString("ascii"), nonce);
  });

  it("should decode Type 2 message. NTLMv2 UCS2", function () {
    const type2 = ntlm.decodeType2Message(NTLMv2ucsType2);
    // ["Negotiate Unicode", "Request Target", "Target Type Domain", "Negotiate NTLM2 Key", "Negotiate Target Info", "Negotiate Version"]
    assert.equal(type2.flags, 0x02890005);
    assert.equal(type2.version, 2);
    assert.equal(type2.encoding, "ucs2");
    assert.equal(type2.targetInfo.parsed["DOMAIN"], domainName.toUpperCase());
    assert.equal(type2.targetInfo.parsed["SERVER_TIMESTAMP"], undefined);
    assert.equal(type2.challenge.toString("ascii"), nonce);
  });

  it("should decode Type 2 message. NTLMv2 ASCII with full target info", function () {
    const type2 = ntlm.decodeType2Message(NTLMv2asciiType2withFullTargetInfo);
    // ["Negotiate OEM", "Request Target", "Target Type Domain", "Negotiate NTLM2 Key", "Negotiate Target Info", "Negotiate Version"]
    assert.equal(type2.flags, 0x02890006);
    assert.equal(type2.version, 2);
    assert.equal(type2.encoding, "ascii");
    assert.equal(type2.targetInfo.parsed["DOMAIN"], domainName.toUpperCase());
    assert.notEqual(type2.targetInfo.parsed["SERVER_TIMESTAMP"], undefined);
    assert.equal(type2.challenge.toString("ascii"), nonce);
  });

  it("should decode Type 2 message. NTLMv2 UCS2 with full target info", function () {
    const type2 = ntlm.decodeType2Message(NTLMv2ucsType2withFullTargetInfo);
    // ["Negotiate Unicode", "Request Target", "Target Type Domain", "Negotiate NTLM2 Key", "Negotiate Target Info", "Negotiate Version"]
    assert.equal(type2.flags, 0x02890005);
    assert.equal(type2.version, 2);
    assert.equal(type2.encoding, "ucs2");
    assert.equal(type2.targetInfo.parsed["DOMAIN"], domainName.toUpperCase());
    assert.notEqual(type2.targetInfo.parsed["SERVER_TIMESTAMP"], undefined);
    assert.equal(type2.challenge.toString("ascii"), nonce);
  });

  it("should create expected Type 3 message. NTLMv1 ASCII", function () {
    const type1 = ntlm.createType1Message(1, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv1asciiType2);
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      undefined,
      undefined
    );
    assert.equal(type3.header(), NTLMv1asciiType3);
  });

  it("should create expected Type 3 message. NTLMv1 UCS2", function () {
    const type1 = ntlm.createType1Message(1, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv1ucsType2);
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      undefined,
      undefined
    );
    assert.equal(type3.header(), NTLMv1ucsType3);
  });

  it("should create expected Type 3 message. NTLMv2 ASCII", function () {
    const type1 = ntlm.createType1Message(2, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv2asciiType2);
    // Since the client nonce and timestamp are generated by the client, we have
    // to force usage of the actual values from our expected answer (which was generated by another the python ntlm-auth client)
    let buf = Buffer.from(NTLMv2asciiType3.substring(5), "base64");
    let timestamp_index = 121 + 16 + 8;
    let timestamp = buf.readUInt32LE(timestamp_index + 4).toString(16) + buf.readUInt32LE(timestamp_index).toString(16);
    let client_nonce = buf.slice(timestamp_index + 8, timestamp_index + 16).toString("hex");
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      client_nonce,
      timestamp
    );
    assert.equal(type3.header(), NTLMv2asciiType3);
  });

  it("should create expected Type 3 message. NTLMv2 UCS2", function () {
    const type1 = ntlm.createType1Message(2, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv2ucsType2);
    // Since the client nonce and timestamp are generated by the client, we have
    // to force usage of the actual values from our expected answer (which was generated by another the python ntlm-auth client)
    let buf = Buffer.from(NTLMv2ucsType3.substring(5), "base64");
    let timestamp_index = 146 + 16 + 8;
    let timestamp = buf.readUInt32LE(timestamp_index + 4).toString(16) + buf.readUInt32LE(timestamp_index).toString(16);
    let client_nonce = buf.slice(timestamp_index + 8, timestamp_index + 16).toString("hex");
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      client_nonce,
      timestamp
    );
    assert.equal(type3.header(), NTLMv2ucsType3);
  });

    it("should create expected Type 3 message. NTLMv2 ASCII KeyExchange", function () {
    const type1 = ntlm.createType1Message(2, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv2asciiType2WithKeyExchange);

    /*
    console.log(type1.raw.toString('base64'));
    console.log(NTLMv2asciiType2);

    console.log(type1.raw);
      let bur = Buffer.from(NTLMv2asciiType2.substring(5), "base64");
    console.log(bur);
      bur.writeUint8(0xe2, 23);
      console.log(bur);
      console.log(bur.toString("base64"));
      */
    // Since the client nonce and timestamp are generated by the client, we have
    // to force usage of the actual values from our expected answer (which was generated by another the python ntlm-auth client)
    let buf = Buffer.from(NTLMv2asciiType3.substring(5), "base64");
    let timestamp_index = 121 + 16 + 8;
    let timestamp = buf.readUInt32LE(timestamp_index + 4).toString(16) + buf.readUInt32LE(timestamp_index).toString(16);
    let client_nonce = buf.slice(timestamp_index + 8, timestamp_index + 16).toString("hex");
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      client_nonce,
      timestamp
    );
    //assert.equal(type3.header(), NTLMv2asciiType3);
  });

  /*
TlRMTVNTUAABAAAAArAI4goACgAoAAAACQAJADIAAAAKALpHAAAAD1VSU0EtTUlOT1JMSUdIVENJVFk
TlRMTVNTUAACAAAACgAKADgAAAAGAIkCU3J2Tm9uY2UAAAAAAAAAABwAHABCAAAACgC6RwAAAA9VUlNBLU1JTk9SAgAUAFUAUgBTAEEALQBNAEkATgBPAFIAAAAAAA
*/
    /* TODO bjowes

  it("should create expected Type 3 message. NTLMv2 ASCII with full target info", function () {
    const type1 = ntlm.createType1Message(2, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv2asciiType2withFullTargetInfo);
    // Since the client nonce is generated by the client, we have
    // to force usage of the actual values from our expected answer (which was generated by another the python ntlm-auth client)
    let buf = Buffer.from(NTLMv2asciiType3withFullTargetInfo.substring(5), "base64");
    let timestamp_index = 137 + 16 + 8;
    let client_nonce = buf.slice(timestamp_index + 8, timestamp_index + 16).toString("hex");
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      client_nonce,
      undefined
    );
    assert.equal(type3.header(), NTLMv2asciiType3withFullTargetInfo);
  });

  it("should create expected Type 3 message. NTLMv2 UCS2 with full target info", function () {
    const type1 = ntlm.createType1Message(2, hostName.toUpperCase(), domainName.toUpperCase());
    const type2 = ntlm.decodeType2Message(NTLMv2ucsType2withFullTargetInfo);
    // Since the client nonce is generated by the client, we have
    // to force usage of the actual values from our expected answer (which was generated by another the python ntlm-auth client)
    let buf = Buffer.from(NTLMv2ucsType3withFullTargetInfo.substring(5), "base64");
    let timestamp_index = 162 + 16 + 8;
    let client_nonce = buf.slice(timestamp_index + 8, timestamp_index + 16).toString("hex");
    const type3 = ntlm.createType3Message(
      type1,
      type2,
      user,
      password,
      hostName.toUpperCase(),
      domainName.toUpperCase(),
      client_nonce,
      undefined
    );
    assert.equal(type3.header(), NTLMv2ucsType3withFullTargetInfo);
  });
  */
});
