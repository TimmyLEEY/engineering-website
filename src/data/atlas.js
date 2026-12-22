import { expertise } from './expertise.js'

const images = ['civil','steel','pump','power','earth','review']
const scopes = [
  ['Ground and water','Site grading / Surface drainage / Access roads','How will rainwater move across the site once the building and roads are in place?','A level survey, the site boundary and proposed entrances help establish the falls and connections.'],
  ['Loads and spans','Foundation layout / Steel connections / Reinforced concrete','Where can the building carry loads without interrupting the way people use it?','Column spacing, floor loads and service openings inform the choice of structural system.'],
  ['Air and water','Cooling and ventilation / Plumbing / Plant rooms','Can equipment be maintained after the ceilings and partitions are in place?','Identify spaces with high heat loads, water demand and access requirements early in the brief.'],
  ['Power and light','Distribution / Lighting / Cable containment','Which loads need to stay powered if the main supply is interrupted?','An equipment schedule helps distinguish ordinary demand from essential circuits and future capacity.'],
  ['Material and sequence','Site preparation / Structural works / Envelope and finishes','How will materials reach each work area as the structure rises?','Access restrictions, storage and lifting zones shape the sequence from groundworks to enclosure.'],
  ['Time and resources','Work packages / Procurement / Handover planning','Which decisions have the longest lead times?','Map approvals and deliveries to the trades that depend on them, then review the programme against progress on site.'],
]
export const services = expertise.map(([title,text],i)=>({
  title,text,image:images[i],path:'/services/'+title.toLowerCase().replaceAll(' ','-'),scope:scopes[i],
}))
export const works = [
  ['steel-roof-trusses-and-columns','Roof trusses','Steelwork','The repeated triangular frames make the span visible. At each end, a column carries the roof line down to the ground.'],
  ['walkway-paver-installation','Paving by hand','External works','A narrow working edge separates laid paving from the prepared ground. Stacks of blocks sit within reach of the installation team.'],
  ['slab-reinforcement-and-timber-formwork','Before the pour','Concrete','Intersecting bars form a grid across the timber deck. The edges of the formwork trace the future outline of the slab.'],
  ['open-steel-bays-and-site-materials','Open bays','Steelwork','With the perimeter still open, the spacing of the steel frame can be read across the site.'],
  ['concrete-slab-and-site-crew','At slab level','Concrete','The low viewpoint follows the surface of the concrete across the site to the crew working at its edge.'],
  ['steel-frame-and-stacked-beams','Steel in sequence','Steelwork','Members stored at ground level sit alongside the standing frame, showing the difference between loose steel and the assembled structure.'],
].map(([slug,title,type,text])=>({title,type,text,path:'/projects/'+slug,image:'/'+slug}))
