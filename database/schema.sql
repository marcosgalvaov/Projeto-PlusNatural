create database plusnatural;
use plusnatural;

create table Projeto(
	id_proj int primary key not null auto_increment,
    tit_proj varchar(50) not null,
    desc_proj varchar(500) not null,
    tec_proj varchar(500),
    hor_proj int,
    status_proj boolean not null default true,
    nec_proj varchar(500)
);

create table Equipe(
	id_equip int primary key not null auto_increment,
    seg_equip varchar(50) not null
);

create table Colaborador(
	id_col int primary key not null auto_increment,
    nome_col varchar(100) not null,
    func_col varchar(50) not null,
    id_equip int not null,
    foreign key (id_equip) references Equipe(id_equip)
);

create table Participacao(
	id_proj int not null,
    id_col int not null,
    
    primary key(id_proj, id_col),
    
    foreign key(id_proj) references Projeto(id_proj),
    foreign key(id_col) references Colaborador(id_col)
);

