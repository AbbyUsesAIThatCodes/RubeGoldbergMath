// The fixed numbers (givens) shown at the top of each machine's math panel.
import { fractionText } from '../sim/common.js';

export function givens(type, cfg, cargo) {
  const load = [`Load (${cargo.name})`, `${cargo.weight} N`];
  const door = ['Doorway Height', `${cfg.targetCm} cm`];
  switch (type) {
    case 'seesaw': return [load, ['Effort Weight', `${cfg.effortWeight} N`], ['Effort Distance', `${cfg.effortDrop} cm down`], ['Beam Length', `${cfg.beamCm} cm`], door];
    case 'wheelbarrow': return [load, ['Winch Strength', `${cfg.winchForce} N`], ['Effort Distance', `winch pulls ${cfg.pull} cm`], ['Carrier To Winch', `${cfg.loadToEffort} cm`], door];
    case 'flipper': return [load, ['Piston Strength', `${cfg.pistonForce} N`], ['Effort Distance', `piston pushes ${cfg.stroke} cm`], ['Load Arm', `${cfg.loadArm} cm`], door];
    case 'tackle': return [load, ['Counterweight', `${cfg.effortWeight} N`], ['Effort Distance', `falls ${cfg.effortDrop} cm`], door];
    case 'elevator': return [load, ['Supporting Strands', `${cfg.strands}`], ['Empty Bucket', `${cfg.bucketWeight} N`], ['Each Sandbag', `${cfg.bagWeight} N`], ['Doorway Height', `${cfg.targetCm} cm (car always stops here)`], ['Safety Brake', 'trips above 1 m/s']];
    case 'hoist': return [load, ['Motor Strength', `${cfg.motorForce} N`], door];
    case 'rack': case 'rack2': return [load, ['Motor Turns', `${cfg.motorTurns}`], ['Rack Per Pinion Turn', `${cfg.pinionTravel} cm`], ['Motor Push (1:1)', `${cfg.motorForce} N`], door];
    case 'holes': return [['Motor Turns (Top Gear)', `${cfg.motorTurns}`], ['Top Hole Reaches Tube', `after ${fractionText(cfg.topTurns)} turn`], ['Bottom Hole Reaches Tube', `after ${fractionText(cfg.bottomTurns)} turn of the bottom plate`], ['Bottom Plate', 'spins the other way']];
    case 'wheel': return [['Crank Turns', `${cfg.crankTurns}`], ['Exit Door', `${fractionText(cfg.exitTurns)} turn clockwise from the top`], ['Pocket Starts', 'at the top (0)']];
    default: return [load];
  }
}
