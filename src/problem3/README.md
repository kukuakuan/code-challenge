# WalletPage Critical Issues & Anti-patterns

This document outlines the critical issues and anti-patterns found in the `WalletPage.tsx` component that need immediate attention.

## 🚨 Critical Issues

### 1. Undefined Variable Bug (Runtime Error)
**Location:** Line 40
```typescript
if (lhsPriority > -99) {
```
**Problem:** `lhsPriority` is undefined and should be `balancePriority`
**Impact:** This will cause a `ReferenceError` at runtime, crashing the application
**Fix:** Replace `lhsPriority` with `balancePriority`

### 2. Inverted Filter Logic (Business Logic Error)
**Location:** Lines 41-42
```typescript
if (balance.amount <= 0) {
  return true; // Keeping zero/negative balances
}
```
**Problem:** The logic is backwards - typically you want to filter OUT zero/negative balances, not keep them
**Impact:** Only keeping balances with priority > -99 AND amount <= 0 makes no business sense
**Fix:** Change condition to `balance.amount > 0` to keep positive balances

## ⚠️ Performance Issues

### 3. Missing useMemo Dependencies
**Location:** Line 56
```typescript
}, [balances, prices]);
```
**Problem:** `getPriority` function is used inside the useMemo but not listed as a dependency
**Impact:** Could cause stale closures, though `getPriority` is stable in this case
**Fix:** Add `getPriority` to the dependency array or move it outside the component

### 4. Inefficient Double Mapping
**Location:** Lines 58 and 65
```typescript
const formattedBalances = sortedBalances.map(...) // First map
const rows = sortedBalances.map(...) // Second map on different array
```
**Problem:** Two separate map operations when one could suffice, and `rows` uses `sortedBalances` instead of `formattedBalances`
**Impact:** Unnecessary re-computation and inconsistent data usage
**Fix:** Combine operations or use `formattedBalances` for the rows mapping

### 5. Missing useMemo for Expensive Operations
**Location:** Lines 58 and 65
```typescript
const formattedBalances = sortedBalances.map(...)
const rows = sortedBalances.map(...)
```
**Problem:** `formattedBalances` transformation and `rows` rendering aren't memoized despite being expensive
**Impact:** Re-computation on every render, poor performance
**Fix:** Wrap both operations in `useMemo` with appropriate dependencies

## 🔧 Type Safety Issues

### 6. Loose Type Annotations
**Location:** Line 17
```typescript
const getPriority = (blockchain: any): number =>
```
**Problem:** Using `any` type defeats TypeScript's type safety
**Impact:** No compile-time type checking, potential runtime errors
**Fix:** Define a proper union type for supported blockchains

### 7. Missing Interface Properties
**Location:** Line 37
```typescript
const balancePriority = getPriority(balance.blockchain);
```
**Problem:** `blockchain` property doesn't exist on `WalletBalance` interface
**Impact:** TypeScript compilation error
**Fix:** Add `blockchain` property to `WalletBalance` interface

### 8. Empty Interface Extension
**Location:** Line 11
```typescript
interface Props extends BoxProps {}
```
**Problem:** Empty interface that just extends another interface
**Impact:** Unnecessary code complexity
**Fix:** Use `BoxProps` directly or add meaningful properties

## 🎯 React Best Practices Violations

### 9. Improper Key Usage
**Location:** Line 71
```typescript
key={index}
```
**Problem:** Using array index as key is an anti-pattern
**Impact:** Poor performance during re-renders, potential UI bugs
**Fix:** Use stable, unique identifiers like `balance.currency` or a combination of properties

## Summary

These issues range from critical runtime errors to performance problems and type safety concerns. The most urgent fixes needed are:

1. **Fix the undefined variable bug** (immediate crash)
2. **Correct the inverted filter logic** (business logic error)
3. **Add proper TypeScript types** (type safety)
4. **Optimize rendering performance** (user experience)

The code needs a comprehensive refactor to address these fundamental issues and follow React and TypeScript best practices.
