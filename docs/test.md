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

## 6. Final integration - 14/12/2026

Integration commit: 3201dd7

| Test suite | Passed |
|---|---:|
| events.test.js | 10 |
| validation.test.js | 7 |
| filters.test.js | 3 |
| calendar.test.js | 5 |
| Total | 25 |

- Test suites: 4/4 passed.
- Tests: 25/25 passed.
- Failed tests: 0.
- Execution time: 3.485 s.
- Functional browser validation completed.
- Empty event rendering corrected.
- Calendar duration calculation corrected.

## 7. Dependency audit

- Production dependencies: 0 reported vulnerabilities.
- Development dependencies: 18 moderate vulnerabilities.
- Current Jest version retained for integration stability.

## 8. CI/CD validation

Azure preview deployment succeeded in pull request #4.
Final production deployment and CI failure demonstration
remain to be validated.
