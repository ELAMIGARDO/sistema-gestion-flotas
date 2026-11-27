export const modules = [
  {
    key: 'vehiculos', path: 'vehiculos', title: 'Gestión de vehículos',
    description: 'Administra las unidades que forman parte de la flota.',
    singular: 'vehículo', plural: 'vehículos', icon: 'truck', searchPlaceholder: 'Buscar por placa, marca o modelo',
    fields: [
      { name: 'placa', label: 'Placa', required: true, placeholder: 'ABC-123' },
      { name: 'marca', label: 'Marca', required: true, placeholder: 'Toyota' },
      { name: 'modelo', label: 'Modelo', required: true, placeholder: 'Hilux' },
      { name: 'anio', label: 'Año', type: 'number', required: true, placeholder: '2024' },
      { name: 'estado', label: 'Estado', type: 'select', options: ['Activo', 'En taller', 'Inactivo'] }
    ],
    columns: [{key:'placa',label:'Placa'},{key:'marca',label:'Marca'},{key:'modelo',label:'Modelo'},{key:'anio',label:'Año'},{key:'estado',label:'Estado',type:'status'}],
    seed: [
      {placa:'ABC-123',marca:'Toyota',modelo:'Hilux',anio:2022,estado:'Activo'},
      {placa:'BCD-456',marca:'Hyundai',modelo:'HD78',anio:2021,estado:'En taller'},
      {placa:'EFG-789',marca:'Kia',modelo:'K2700',anio:2023,estado:'Activo'},
      {placa:'HJK-234',marca:'Mitsubishi',modelo:'L200',anio:2020,estado:'Inactivo'}
    ]
  },
  {
    key:'conductores',path:'conductores',title:'Gestión de conductores',
    description:'Registra conductores y administra su disponibilidad operativa.',
    singular:'conductor',plural:'conductores',icon:'users',searchPlaceholder:'Buscar por DNI o nombre',
    fields:[
      {name:'dni',label:'DNI',required:true,placeholder:'12345678'},
      {name:'nombres',label:'Nombres',required:true,placeholder:'Nombres'},
      {name:'apellidos',label:'Apellidos',required:true,placeholder:'Apellidos'},
      {name:'licencia',label:'Licencia',required:true,placeholder:'Q12345678'},
      {name:'disponibilidad',label:'Disponibilidad',type:'select',options:['Disponible','En viaje','No disponible']}
    ],
    columns:[{key:'dni',label:'DNI'},{key:'nombres',label:'Nombres'},{key:'apellidos',label:'Apellidos'},{key:'licencia',label:'Licencia'},{key:'disponibilidad',label:'Disponibilidad',type:'status'}],
    seed:[
      {dni:'71234567',nombres:'Diego',apellidos:'Rojas',licencia:'Q71234567',disponibilidad:'Disponible'},
      {dni:'72345678',nombres:'Carlos',apellidos:'Mendoza',licencia:'A72345678',disponibilidad:'En viaje'},
      {dni:'73456789',nombres:'Luis',apellidos:'Vargas',licencia:'A73456789',disponibilidad:'Disponible'},
      {dni:'74567890',nombres:'Sofía',apellidos:'Paredes',licencia:'A74567890',disponibilidad:'No disponible'}
    ]
  },
  {
    key:'viajes',path:'viajes',title:'Gestión de viajes',
    description:'Planifica, registra y consulta los desplazamientos de la flota.',
    singular:'viaje',plural:'viajes',icon:'route',searchPlaceholder:'Buscar por código, placa o destino',
    fields:[
      {name:'codigo',label:'Código',required:true,placeholder:'V-2026-001'},
      {name:'placa',label:'Vehículo',required:true,placeholder:'ABC-123'},
      {name:'conductor',label:'Conductor',required:true,placeholder:'Nombre del conductor'},
      {name:'origen',label:'Origen',required:true,placeholder:'Lima'},
      {name:'destino',label:'Destino',required:true,placeholder:'Callao'},
      {name:'fechaSalida',label:'Fecha de salida',type:'date',required:true},
      {name:'fechaRetorno',label:'Fecha de retorno',type:'date'},
      {name:'estado',label:'Estado',type:'select',options:['Programado','En curso','Finalizado']}
    ],
    columns:[{key:'codigo',label:'Código'},{key:'placa',label:'Vehículo'},{key:'conductor',label:'Conductor'},{key:'origen',label:'Origen'},{key:'destino',label:'Destino'},{key:'fechaSalida',label:'Fecha salida'},{key:'estado',label:'Estado',type:'status'}],
    seed:[
      {codigo:'V-2026-014',placa:'ABC-123',conductor:'Diego Rojas',origen:'Lima',destino:'Callao',fechaSalida:'2026-11-25',fechaRetorno:'',estado:'En curso'},
      {codigo:'V-2026-013',placa:'EFG-789',conductor:'Luis Vargas',origen:'Lima',destino:'Ate',fechaSalida:'2026-11-24',fechaRetorno:'2026-11-24',estado:'Finalizado'},
      {codigo:'V-2026-012',placa:'HJK-234',conductor:'Sofía Paredes',origen:'Lima',destino:'Lurín',fechaSalida:'2026-11-23',fechaRetorno:'',estado:'Programado'}
    ]
  },
  {
    key:'gastos',path:'gastos',title:'Gestión de gastos',
    description:'Registra y controla los gastos asociados a cada viaje.',
    singular:'gasto',plural:'gastos',icon:'wallet',searchPlaceholder:'Buscar por código, tipo o placa',
    fields:[
      {name:'codigo',label:'Código',required:true,placeholder:'G-2026-001'},
      {name:'viaje',label:'Viaje asociado',required:true,placeholder:'V-2026-014'},
      {name:'placa',label:'Vehículo',required:true,placeholder:'ABC-123'},
      {name:'tipo',label:'Tipo de gasto',type:'select',options:['Combustible','Peajes','Alimentación','Hospedaje','Otros']},
      {name:'monto',label:'Monto (S/)',type:'number',required:true,placeholder:'150.00'},
      {name:'fecha',label:'Fecha',type:'date',required:true}
    ],
    columns:[{key:'codigo',label:'Código'},{key:'viaje',label:'Viaje'},{key:'placa',label:'Vehículo'},{key:'tipo',label:'Tipo de gasto'},{key:'monto',label:'Monto',format:'currency'},{key:'fecha',label:'Fecha'}],
    seed:[
      {codigo:'G-2026-042',viaje:'V-2026-014',placa:'ABC-123',tipo:'Combustible',monto:'380.00',fecha:'2026-11-25'},
      {codigo:'G-2026-041',viaje:'V-2026-013',placa:'EFG-789',tipo:'Peajes',monto:'48.50',fecha:'2026-11-24'},
      {codigo:'G-2026-040',viaje:'V-2026-012',placa:'HJK-234',tipo:'Combustible',monto:'290.00',fecha:'2026-11-23'}
    ]
  },
  {
    key:'mantenimientos',path:'mantenimientos',title:'Gestión de mantenimientos',
    description:'Registra las intervenciones y conserva el historial de cada vehículo.',
    singular:'mantenimiento',plural:'mantenimientos',icon:'wrench',searchPlaceholder:'Buscar por placa o descripción de falla',
    fields:[
      {name:'placa',label:'Vehículo',required:true,placeholder:'ABC-123'},
      {name:'fechaIngreso',label:'Fecha de ingreso',type:'date',required:true},
      {name:'descripcionFalla',label:'Descripción de la falla',type:'textarea',required:true,placeholder:'Describe el mantenimiento realizado'},
      {name:'costoTaller',label:'Costo de taller (S/)',type:'number',required:true,placeholder:'850.00'},
      {name:'estado',label:'Estado',type:'select',options:['En taller','Finalizado']}
    ],
    columns:[{key:'placa',label:'Vehículo'},{key:'fechaIngreso',label:'Fecha de ingreso'},{key:'descripcionFalla',label:'Descripción'},{key:'costoTaller',label:'Costo',format:'currency'},{key:'estado',label:'Estado',type:'status'}],
    seed:[
      {placa:'BCD-456',fechaIngreso:'2026-11-24',descripcionFalla:'Revisión de sistema de frenos',costoTaller:'1250.00',estado:'En taller'},
      {placa:'ABC-123',fechaIngreso:'2026-10-18',descripcionFalla:'Cambio de aceite y filtros',costoTaller:'420.00',estado:'Finalizado'},
      {placa:'EFG-789',fechaIngreso:'2026-09-10',descripcionFalla:'Revisión de neumáticos',costoTaller:'280.00',estado:'Finalizado'}
    ]
  },
  {
    key:'consultas',path:'consultas',title:'Consultas generales',
    description:'Consulta la información registrada en los diferentes módulos del sistema.',
    singular:'registro',plural:'registros',icon:'search',searchPlaceholder:'Buscar en los registros',
    fields:[],
    columns:[{key:'modulo',label:'Módulo'},{key:'referencia',label:'Referencia'},{key:'detalle',label:'Detalle'},{key:'fecha',label:'Fecha'},{key:'estado',label:'Estado',type:'status'}],
    seed:[
      {modulo:'Viajes',referencia:'V-2026-014',detalle:'Lima → Callao · ABC-123',fecha:'2026-11-25',estado:'En curso'},
      {modulo:'Vehículos',referencia:'ABC-123',detalle:'Toyota Hilux · 2022',fecha:'2026-11-25',estado:'Activo'},
      {modulo:'Conductores',referencia:'71234567',detalle:'Diego Rojas',fecha:'2026-11-25',estado:'Disponible'},
      {modulo:'Mantenimientos',referencia:'BCD-456',detalle:'Revisión de frenos',fecha:'2026-11-24',estado:'En taller'}
    ]
  }
]
