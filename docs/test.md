# CampusEvents – Tests and Validation Report

**Author:** Imane Idhaddou  
**Branch:** testing-deployment  
**Date:** 13/12/2026  
**Node.js version:** v26.13.1 
**npm version:** 10.8.1  
**Tested commit:** 11e054c

## 1. Objective

Ensure the reliability of event data and application functionality before deployment using Jest.

## 2. Automated Test Results

events.test.js , tests: 10 , status: PASS 
validation.test.js | 6 | PASS |
filters.test.js | 3 | PASS |
**Total**  tests: **19**  status: **PASS** |

- Test suites: 3/3 passed.
- Failed tests: 0.
- Execution time: 1.319 s.

## 3. Manual Testing

| Functionality | Result |
|---|---|
Functionality Event:  search , result : PASS |
| Category filtering | PASS |
| Chronological sorting | PASS |
| Event details | PASS |
| Calendar download and duration | PASS |
| Mobile responsiveness | PASS |
| Browser console | PASS |

## 4. Failure Demonstration

A duplicate event ID was temporarily introduced to demonstrate failure detection. The original data was restored, and all 19 tests passed again.

## 5. Conclusion

All 19 automated tests passed successfully. Manual validation was completed. The tests are ready for integration into the CI/CD pipeline.