"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  DEFAULT_SELECTION,
  TEETH_PER_ARCH,
  allTeeth,
  computeEstimate,
  recommendedMethod,
  type CalculatorSelection,
  type GoalId,
  type LoyaltyId,
  type MethodId,
} from "@/lib/calculator";
import type { Dictionary, Locale } from "@/lib/content/types";
import {
  formatCostRange,
  formatDuration,
  interpolate,
} from "@/lib/format";

interface ToothSlot {
  number: number;
  left: number;
  top: number;
  arch: "upper" | "lower";
}

const TOOTH_WIDTH = 6.6;
const ARCH_SPAN = 88;
const ARCH_OFFSET = 6;
const ARCH_DEPTH = 20;
const UPPER_ARCH_TOP = 34;
const LOWER_ARCH_TOP = 54;

/** Trim float noise so SSR and the browser's CSSOM serialize identical styles. */
function roundCoord(value: number): number {
  return Math.round(value * 100) / 100;
}

function buildArch(): ToothSlot[] {
  const slots: ToothSlot[] = [];

  for (let index = 0; index < TEETH_PER_ARCH; index += 1) {
    const t = (index + 0.5) / TEETH_PER_ARCH;
    const curve = Math.sin(Math.PI * t);
    const left = roundCoord(ARCH_OFFSET + t * ARCH_SPAN - TOOTH_WIDTH / 2);
    const rise = (1 - curve) * ARCH_DEPTH;

    slots.push({
      number: index + 1,
      left,
      top: roundCoord(UPPER_ARCH_TOP - rise),
      arch: "upper",
    });
    slots.push({
      number: TEETH_PER_ARCH + index + 1,
      left,
      top: roundCoord(LOWER_ARCH_TOP + rise),
      arch: "lower",
    });
  }

  return slots;
}

const ARCH_SLOTS = buildArch();
const GOAL_IDS: GoalId[] = ["straighten", "replace", "whiten", "makeover"];
const METHOD_IDS: MethodId[] = ["aligners", "veneers", "implant"];
const LOYALTY_IDS: LoyaltyId[] = ["member", "new"];

const TOOTH_SHAPE = "absolute flex items-center justify-center border";

const PANEL_CLASS =
  "flex flex-col gap-gutter-md rounded-lg border border-white/15 bg-gradient-to-b from-cobalt-tint/80 via-cobalt to-[#274f90] text-on-cobalt shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_26px_52px_-32px_rgba(10,50,100,0.65)]";

interface CalculatorProps {
  dict: Dictionary;
  locale: Locale;
}

export function Calculator({ dict, locale }: CalculatorProps) {
  const copy = dict.calculator;
  const [selection, setSelection] = useState<CalculatorSelection>(DEFAULT_SELECTION);

  const estimate = computeEstimate(selection);
  const selectedCount = selection.teeth.length;
  const allSelected = selectedCount === ARCH_SLOTS.length;
  const someSelected = selectedCount > 0 && !allSelected;

  const selectGoal = (goal: GoalId) => {
    setSelection((previous) => ({
      ...previous,
      goal,
      method: recommendedMethod(goal),
    }));
  };

  const selectMethod = (method: MethodId) => {
    setSelection((previous) => ({ ...previous, method }));
  };

  const selectLoyalty = (loyalty: LoyaltyId) => {
    setSelection((previous) => ({ ...previous, loyalty }));
  };

  const toggleTooth = (tooth: number) => {
    setSelection((previous) => ({
      ...previous,
      teeth: previous.teeth.includes(tooth)
        ? previous.teeth.filter((item) => item !== tooth)
        : [...previous.teeth, tooth],
    }));
  };

  const toggleAllTeeth = () => {
    setSelection((previous) => ({
      ...previous,
      teeth: previous.teeth.length === ARCH_SLOTS.length ? [] : allTeeth(),
    }));
  };

  const recommendedDoctors = estimate.doctors.map(
    (id) => dict.specialists.doctors[id],
  );
  const durationText = formatDuration(
    estimate.duration,
    copy.durationForms[estimate.duration.unit],
    locale,
  );
  const costText = formatCostRange(
    estimate.cost,
    copy.costTemplate,
    copy.currency,
    locale,
  );

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-title"
      className="relative isolate overflow-hidden bg-surface py-section-md lg:py-section-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="hero-orb hero-orb-b -end-24 top-16 size-[24rem] bg-[radial-gradient(circle_at_50%_50%,rgba(56,155,255,0.34),transparent_70%)] opacity-40" />
        <div className="hero-orb hero-orb-a -start-24 bottom-10 size-[26rem] bg-[radial-gradient(circle_at_30%_30%,rgba(11,95,199,0.32),transparent_70%)] opacity-35" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-gutter-lg sm:gap-gutter-xl sm:px-gutter-xl">
        <SectionHeading
          id="calculator-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          body={copy.body}
        />

        <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-12 lg:items-stretch">
          <Reveal className="flex flex-col gap-gutter-md lg:col-span-3">
            <fieldset className={`${PANEL_CLASS} p-gutter-lg`}>
              <legend className="sr-only">{copy.goalStep}</legend>
              <h3
                aria-hidden="true"
                className="font-title text-title-md text-on-cobalt"
              >
                {copy.goalStep}
              </h3>
              <div className="flex flex-col gap-gutter-sm">
                {GOAL_IDS.map((goal) => (
                  <label
                    key={goal}
                    className="flex cursor-pointer items-center gap-gutter-sm"
                  >
                    <input
                      type="radio"
                      name="calc-goal"
                      value={goal}
                      checked={selection.goal === goal}
                      onChange={() => selectGoal(goal)}
                      className="size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-on-cobalt/60 bg-transparent transition-colors duration-150 checked:border-[6px] checked:border-accent-azure"
                    />
                    <span className="font-body text-body-md">{copy.goals[goal]}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={`${PANEL_CLASS} p-gutter-lg`}>
              <h3 className="font-title text-title-md text-on-cobalt">
                {copy.methodStep}
              </h3>
              <div className="grid grid-cols-3 gap-gutter-xs">
                {METHOD_IDS.map((method) => {
                  const active = selection.method === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectMethod(method)}
                      className={`rounded-sm px-gutter-xs py-gutter-sm font-label text-label-sm transition-[background-color,color,scale] duration-200 ease-calm active:scale-95 ${
                        active
                          ? "bg-primary text-on-primary"
                          : "bg-cobalt-tint text-on-cobalt hover:bg-outline-cobalt"
                      }`}
                    >
                      {copy.methods[method].tab}
                    </button>
                  );
                })}
              </div>
              <p
                key={selection.method}
                className="value-in font-label text-label-sm text-on-cobalt/80"
              >
                {copy.methods[selection.method].name}
              </p>
            </div>

            <fieldset className={`${PANEL_CLASS} flex-1 p-gutter-lg`}>
              <legend className="sr-only">{copy.loyaltyStep}</legend>
              <h3
                aria-hidden="true"
                className="font-title text-title-md text-on-cobalt"
              >
                {copy.loyaltyStep}
              </h3>
              <div className="flex flex-col gap-gutter-sm">
                {LOYALTY_IDS.map((loyalty) => (
                  <label
                    key={loyalty}
                    className="flex cursor-pointer items-center gap-gutter-sm"
                  >
                    <input
                      type="radio"
                      name="calc-loyalty"
                      value={loyalty}
                      checked={selection.loyalty === loyalty}
                      onChange={() => selectLoyalty(loyalty)}
                      className="size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-on-cobalt/60 bg-transparent transition-colors duration-150 checked:border-[6px] checked:border-accent-azure"
                    />
                    <span className="font-body text-body-md">
                      {copy.loyalty[loyalty]}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Reveal>

          <Reveal
            delay={90}
            className={`${PANEL_CLASS} p-gutter-md sm:p-gutter-lg lg:col-span-5`}
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-cobalt">
                {copy.teethStep}
              </h3>
              <button
                type="button"
                role="checkbox"
                aria-checked={allSelected ? true : someSelected ? "mixed" : false}
                onClick={toggleAllTeeth}
                className="flex items-center gap-gutter-xs font-label text-label-sm text-on-cobalt"
              >
                <span
                  aria-hidden="true"
                  className={`flex size-4 items-center justify-center rounded-sm border transition-colors duration-150 ${
                    allSelected || someSelected
                      ? "border-accent-azure bg-accent-azure text-primary-deep"
                      : "border-on-cobalt/60"
                  }`}
                >
                  {allSelected ? (
                    <CheckIcon className="value-in size-3" />
                  ) : someSelected ? (
                    <span className="value-in h-0.5 w-2 rounded-full bg-current" />
                  ) : null}
                </span>
                <span>{copy.allTeeth}</span>
              </button>
            </div>

            <div className="my-auto flex flex-col gap-gutter-sm">
              <div
                dir="ltr"
                role="group"
                aria-label={copy.archAria}
                className="relative mx-auto aspect-[4/3] w-full max-w-[560px]"
              >
                <span
                  aria-hidden="true"
                  className="arch-glow pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(56,155,255,0.42)_0%,rgba(56,155,255,0)_65%)] blur-2xl"
                />
                {ARCH_SLOTS.map((slot) => {
                  const selected = selection.teeth.includes(slot.number);
                  return (
                    <button
                      key={slot.number}
                      type="button"
                      aria-pressed={selected}
                      aria-label={interpolate(copy.toothAria, { n: slot.number })}
                      onClick={() => toggleTooth(slot.number)}
                      style={{
                        left: `${slot.left}%`,
                        top: `${slot.top}%`,
                        width: `${TOOTH_WIDTH}%`,
                        height: "12%",
                      }}
                      className={`${TOOTH_SHAPE} tooth ${
                        slot.arch === "upper"
                          ? "rounded-t-[46%] rounded-b-[30%]"
                          : "rounded-t-[30%] rounded-b-[46%]"
                      } ${
                        selected
                          ? "tooth-selected border-white bg-accent-azure text-primary-deep shadow-[0_0_0_3px_rgba(56,155,255,0.35)]"
                          : "tooth-idle"
                      }`}
                    >
                      {selected ? <CheckIcon className="size-3.5" /> : null}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-gutter-xs font-label text-label-sm text-on-cobalt/80">
                <span>{copy.selectHint}</span>
                <span aria-live="polite" className="tabular-nums">
                  <span key={selectedCount} className="value-in inline-block">
                    {interpolate(copy.selectionCount, { count: selectedCount })}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={180}
            className={`${PANEL_CLASS} p-gutter-lg lg:col-span-4`}
          >
            <h3 className="font-title text-title-md text-on-cobalt">
              {copy.resultTitle}
            </h3>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col items-center gap-gutter-xs rounded-sm bg-surface p-gutter-md text-center text-on-surface">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {copy.complexityLabel}
                </span>
                <span className="font-title text-title-lg text-primary tabular-nums">
                  <span key={estimate.complexity} className="value-in inline-block">
                    {estimate.complexity}%
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-surface-subtle"
                >
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-accent-azure to-primary transition-[width] duration-700 ease-calm rtl:bg-gradient-to-l"
                    style={{ width: `${estimate.complexity}%` }}
                  />
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {copy.complexityNote}
                </span>
              </div>
              <div className="flex flex-col items-center gap-gutter-xs rounded-sm bg-surface p-gutter-md text-center text-on-surface">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {copy.durationLabel}
                </span>
                <span
                  aria-live="polite"
                  className="font-title text-title-lg text-primary tabular-nums"
                >
                  <span key={durationText} className="value-in inline-block">
                    {durationText}
                  </span>
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {copy.durationNote}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm rounded-sm bg-surface p-gutter-md text-on-surface">
              <span className="font-label text-label-sm text-on-surface-variant">
                {copy.doctorsTitle}
              </span>
              <ul className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-1">
                {recommendedDoctors.map((doctor, index) => (
                  <li
                    key={doctor.id}
                    className="value-in flex items-center gap-gutter-xs"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <Image
                      src={doctor.image}
                      alt=""
                      width={32}
                      height={32}
                      sizes="32px"
                      className="size-8 shrink-0 rounded-full object-cover"
                    />
                    <span className="font-label text-label-sm text-on-surface">
                      {doctor.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex flex-col gap-gutter-xs rounded-sm bg-surface p-gutter-md text-on-surface">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {copy.planTitle}
                </span>
                <ul
                  key={estimate.plan}
                  className="flex flex-col gap-gutter-xs font-label text-label-sm text-on-surface"
                >
                  {copy.plans[estimate.plan].map((step, index) => (
                    <li
                      key={step}
                      className="value-in flex gap-gutter-xs"
                      style={{ animationDelay: `${index * 55}ms` }}
                    >
                      <span aria-hidden="true" className="text-primary">
                        •
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between gap-gutter-xs rounded-sm bg-surface p-gutter-md text-on-surface">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {copy.costLabel}
                </span>
                <span
                  aria-live="polite"
                  className="font-title text-title-md text-primary tabular-nums text-balance"
                >
                  <span key={costText} className="value-in inline-block">
                    {costText}
                  </span>
                </span>
                {estimate.discountPercent > 0 ? (
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {interpolate(copy.discountNote, {
                      percent: estimate.discountPercent,
                    })}
                  </span>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mx-auto max-w-2xl text-center font-body text-body-md text-on-surface-variant text-pretty">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}
